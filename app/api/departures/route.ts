import {NextResponse} from 'next/server';
import {getSupabaseAdmin, getSupabasePublicServer} from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

function riyadhToday() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Riyadh',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? '';
  return `${part('year')}-${part('month')}-${part('day')}`;
}

const RESERVED_BOOKING_STATUSES = ['CONFIRMED', 'PAYMENT_RECEIVED', 'PREPARING', 'ACTIVE'] as const;

export async function GET(req: Request) {
  try {
    // Preview deployments may not have a privileged database key. In that case,
    // use only the public Supabase role and the existing public RLS policies.
    // This path intentionally withholds all booking/request counts and seat totals.
    const hasAdminKey = Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY);
    if (process.env.VERCEL_ENV === 'preview' && !hasAdminKey) {
      const publicSupabase = getSupabasePublicServer();
      const url = new URL(req.url);
      const packageSlug = url.searchParams.get('package');
      let packageId: string | null = null;

      if (packageSlug) {
        const { data: pkg, error: packageError } = await publicSupabase
          .from('packages').select('id,active').eq('slug', packageSlug).maybeSingle();
        if (packageError || !pkg?.active) {
          return NextResponse.json({ departures: [] }, { headers: { 'Cache-Control': 'no-store, max-age=0' } });
        }
        packageId = pkg.id;
      }

      let publicDepartureQuery = publicSupabase
        .from('departures')
        .select('id,departure_date,duration_nights,group_size,status,public_label,package_id,seasonal_key,hijri_departure_label,expected_return_date,request_enabled')
        .eq('status', 'OPEN')
        .eq('request_enabled', true)
        .gte('departure_date', riyadhToday())
        .order('departure_date', { ascending: true });

      if (packageId) publicDepartureQuery = publicDepartureQuery.eq('package_id', packageId);
      if (packageSlug === 'ramadan-umrah') {
        publicDepartureQuery = publicDepartureQuery.eq('seasonal_key', 'ramadan-1448');
      } else {
        publicDepartureQuery = publicDepartureQuery.is('seasonal_key', null).not('package_id', 'is', null);
        if (packageSlug === 'elite') publicDepartureQuery = publicDepartureQuery.in('departure_date', ['2027-01-01','2027-01-05','2027-01-10','2027-01-15','2027-01-20']);
      }

      const { data, error } = await publicDepartureQuery;
      if (error) {
        console.error('public_departures_preview_query_failed', error);
        return NextResponse.json({ error: 'Unable to load departure dates.' }, {
          status: 500,
          headers: { 'Cache-Control': 'no-store, max-age=0' },
        });
      }

      const departures = (data ?? []).map((departure) => ({
        ...departure,
        reserved_guests: null,
        groups_filled: null,
        available_seats: null,
        remaining_total_seats: null,
        capacity_per_group: Number(departure.group_size || 8),
        availability_label: 'Open for requests',
      }));

      return NextResponse.json({ departures }, {
        headers: { 'Cache-Control': 'no-store, max-age=0' },
      });
    }

    // Production uses the privileged server key to calculate capacity from private
    // bookings and requests. Never expose those counts or the key to public clients.
    const adminSupabase = getSupabaseAdmin();
    const today = riyadhToday();
    const url = new URL(req.url);
    const packageSlug = url.searchParams.get('package');
    let packageId: string | null = null;
    if (packageSlug) {
      const { data: pkg, error: packageError } = await adminSupabase
        .from('packages').select('id,active').eq('slug', packageSlug).maybeSingle();
      if (packageError || !pkg?.active) return NextResponse.json({ departures: [] }, { headers: { 'Cache-Control': 'no-store, max-age=0' } });
      packageId = pkg.id;
    }
    let departureQuery = adminSupabase
      .from('departures')
      .select('id,departure_date,duration_nights,group_size,max_groups,status,public_label,package_id,seasonal_key,hijri_departure_label,expected_return_date,request_enabled,capacity_guests')
      .eq('status', 'OPEN')
      .gte('departure_date', today)
      .order('departure_date', { ascending: true });
    if (packageId) departureQuery = departureQuery.eq('package_id', packageId);
    if (packageSlug === 'ramadan-umrah') {
      departureQuery = departureQuery.eq('seasonal_key', 'ramadan-1448').eq('request_enabled', true);
    } else {
      // The standard journey form must never receive seasonal departures.
      departureQuery = departureQuery.is('seasonal_key', null).eq('request_enabled', true).not('package_id', 'is', null);
      if (packageSlug === 'elite') departureQuery = departureQuery.in('departure_date', ['2027-01-01','2027-01-05','2027-01-10','2027-01-15','2027-01-20']);
    }
    const { data: departures, error } = await departureQuery;

    if (error) {
      console.error('public_departures_query_failed', error);
      return NextResponse.json({ error: 'Unable to load departure dates.' }, {
        status: 500,
        headers: { 'Cache-Control': 'no-store, max-age=0' },
      });
    }

    if (!departures?.length) {
      return NextResponse.json({ departures: [] }, {
        headers: { 'Cache-Control': 'no-store, max-age=0' },
      });
    }

    const cappedIds = departures.filter((d) => d.max_groups != null).map((d) => d.id);
    const requestCapacityIds = departures.filter((d) => d.capacity_guests != null).map((d) => d.id);
    let bookings: { departure_id: string; guest_count: number | null }[] = [];

    if (cappedIds.length > 0) {
      const { data, error: bookingError } = await adminSupabase
        .from('bookings')
        .select('departure_id,guest_count')
        .in('departure_id', cappedIds)
        .in('status', [...RESERVED_BOOKING_STATUSES]);

      if (bookingError) {
        console.error('public_departure_bookings_query_failed', bookingError);
        return NextResponse.json({ error: 'Unable to load departure availability.' }, {
          status: 500,
          headers: { 'Cache-Control': 'no-store, max-age=0' },
        });
      }
      bookings = data ?? [];
    }

    const reserved = new Map<string, number>();
    if (requestCapacityIds.length > 0) {
      const { data: requests, error: requestError } = await adminSupabase
        .from('journey_requests')
        .select('departure_id,guest_count,status')
        .in('departure_id', requestCapacityIds)
        .neq('status', 'CANCELLED');
      if (requestError) {
        console.error('public_departure_request_capacity_query_failed', requestError);
        return NextResponse.json({ error: 'Unable to load departure availability.' }, {
          status: 500,
          headers: { 'Cache-Control': 'no-store, max-age=0' },
        });
      }
      for (const request of requests ?? []) {
        reserved.set(request.departure_id, (reserved.get(request.departure_id) ?? 0) + Number(request.guest_count ?? 0));
      }
    }
    for (const booking of bookings) {
      if (requestCapacityIds.includes(booking.departure_id)) continue;
      reserved.set(
        booking.departure_id,
        (reserved.get(booking.departure_id) ?? 0) + Number(booking.guest_count ?? 0),
      );
    }

    const enriched = departures.map((departure) => {
      const capacityPerGroup = Number(departure.group_size || 8);
      const reservedGuests = reserved.get(departure.id) ?? 0;
      const groupsFilled = Math.floor(reservedGuests / capacityPerGroup);
      const seatsInCurrentGroup = reservedGuests % capacityPerGroup;
      const capacityRemaining = departure.capacity_guests == null
        ? null
        : Math.max(0, Number(departure.capacity_guests) - reservedGuests);
      const isUnlimitedRamadan = departure.seasonal_key === 'ramadan-1448' && departure.capacity_guests == null && departure.max_groups == null;
      const hasOpenCapacity = isUnlimitedRamadan || (capacityRemaining != null
        ? capacityRemaining > 0
        : departure.max_groups == null || groupsFilled < Number(departure.max_groups));
      const totalCapacity =
        departure.max_groups == null
          ? null
          : capacityPerGroup * Number(departure.max_groups);
      const remainingTotal =
        totalCapacity == null ? null : Math.max(0, totalCapacity - reservedGuests);

      return {
        ...departure,
        reserved_guests: reservedGuests,
        groups_filled: groupsFilled,
        available_seats: hasOpenCapacity ? Math.min(capacityPerGroup - seatsInCurrentGroup, capacityRemaining ?? capacityPerGroup) : 0,
        remaining_total_seats: remainingTotal,
        capacity_per_group: capacityPerGroup,
        availability_label: !hasOpenCapacity
          ? 'Fully booked'
          : seatsInCurrentGroup === 0 && reservedGuests > 0
            ? 'New group opening'
            : 'Limited availability',
      };
    }).filter((departure) => departure.seasonal_key === 'ramadan-1448' && departure.capacity_guests == null && departure.max_groups == null || departure.available_seats > 0);

    return NextResponse.json({ departures: enriched }, {
      headers: { 'Cache-Control': 'no-store, max-age=0' },
    });
  } catch (error) {
    console.error('public_departures_unexpected_error', error);
    return NextResponse.json({ error: 'Unable to load departure dates.' }, {
      status: 500,
      headers: { 'Cache-Control': 'no-store, max-age=0' },
    });
  }
}
