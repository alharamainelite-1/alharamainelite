-- Ramadan Umrah 1448 AH seasonal extension.
-- Preserves the existing SIGNATURE and ELITE package records and workflows.

alter table public.packages
  drop constraint if exists packages_slug_check;

alter table public.packages
  add constraint packages_slug_check
  check (slug = any (array['signature','elite','ramadan-umrah']::text[]));

alter table public.packages
  add column if not exists duration_days integer not null default 10,
  add column if not exists duration_nights integer not null default 9,
  add column if not exists is_seasonal boolean not null default false,
  add column if not exists includes_flights boolean not null default false,
  add column if not exists includes_visa boolean not null default false;

alter table public.packages
  add constraint packages_duration_days_check check (duration_days between 1 and 60),
  add constraint packages_duration_nights_check check (duration_nights between 0 and 59);

insert into public.packages (slug, name, price, currency, positioning, active, duration_days, duration_nights, is_seasonal, includes_flights, includes_visa)
values (
  'ramadan-umrah',
  'RAMADAN UMRAH',
  3950,
  'USD',
  'Seasonal Ramadan 1448 AH journey, 13 days / 12 nights, with international flight and Umrah visa arrangements included.',
  true,
  13,
  12,
  true,
  true,
  true
)
on conflict (slug) do update set
  name = excluded.name,
  price = excluded.price,
  currency = excluded.currency,
  positioning = excluded.positioning,
  active = excluded.active,
  duration_days = excluded.duration_days,
  duration_nights = excluded.duration_nights,
  is_seasonal = excluded.is_seasonal,
  includes_flights = excluded.includes_flights,
  includes_visa = excluded.includes_visa,
  updated_at = now();

alter table public.departures
  add column if not exists package_id uuid references public.packages(id) on delete restrict,
  add column if not exists seasonal_key text,
  add column if not exists hijri_departure_label text,
  add column if not exists expected_return_date date,
  add column if not exists request_enabled boolean not null default false,
  add column if not exists capacity_guests integer;

alter table public.departures
  add constraint departures_capacity_guests_check
  check (capacity_guests is null or capacity_guests >= 1);

alter table public.departures
  add constraint departures_return_after_departure_check
  check (expected_return_date is null or expected_return_date > departure_date);

create index if not exists departures_package_season_request_idx
  on public.departures (package_id, seasonal_key, departure_date)
  where request_enabled = true;

insert into public.departures (
  departure_date, duration_nights, group_size, max_groups, status,
  public_label, package_id, seasonal_key, hijri_departure_label,
  expected_return_date, request_enabled, capacity_guests, notes
)
select v.departure_date::date, 12, 8, null, 'OPEN',
       v.public_label, p.id, 'ramadan-1448', v.hijri_label,
       v.expected_return_date::date, false, null,
       'Expected Umm al-Qura planning date. Verify official Ramadan/Eid announcements before final publication.'
from public.packages p
cross join (values
  ('2027-02-08','1 Ramadan 1448 AH','1 Ramadan','2027-02-20'),
  ('2027-02-17','10 Ramadan 1448 AH','10 Ramadan','2027-03-01'),
  ('2027-02-27','20 Ramadan 1448 AH','20 Ramadan','2027-03-11')
) as v(departure_date, public_label, hijri_label, expected_return_date)
where p.slug = 'ramadan-umrah'
  and not exists (
    select 1 from public.departures d
    where d.departure_date = v.departure_date::date
  );

alter table public.journey_requests
  add column if not exists preferred_contact_method text,
  add column if not exists contact_consent boolean not null default false,
  add column if not exists ramadan_stage text not null default 'NEW_REQUEST',
  add column if not exists assigned_staff_id uuid references public.profiles(id) on delete set null,
  add column if not exists internal_notes text;

alter table public.journey_requests
  add constraint journey_requests_preferred_contact_method_check
  check (preferred_contact_method is null or preferred_contact_method in ('WHATSAPP','EMAIL','PHONE')),
  add constraint journey_requests_ramadan_stage_check
  check (ramadan_stage in ('NEW_REQUEST','CONTACT_PENDING','CONTACTED','ARRANGEMENTS_IN_PROGRESS','WAITING_FOR_CUSTOMER','AWAITING_PAYMENT','CONFIRMED','CANCELLED')),
  add constraint journey_requests_internal_notes_length_check
  check (length(coalesce(internal_notes,'')) <= 4000);

create index if not exists journey_requests_assigned_staff_id_idx
  on public.journey_requests (assigned_staff_id)
  where assigned_staff_id is not null;

create index if not exists journey_requests_ramadan_stage_idx
  on public.journey_requests (ramadan_stage, created_at desc, package_id);


alter table public.booking_travel_admin
  add column if not exists flight_status text not null default 'NOT_STARTED',
  add column if not exists airline text,
  add column if not exists flight_number text,
  add column if not exists outbound_departure_at timestamptz,
  add column if not exists return_departure_at timestamptz,
  add column if not exists ticket_status text not null default 'NOT_ISSUED',
  add column if not exists ticket_reference text,
  add column if not exists ticket_issued_at timestamptz,
  add column if not exists visa_documents_status text not null default 'NOT_STARTED',
  add column if not exists visa_submission_reference text,
  add column if not exists visa_issued_at timestamptz;

alter table public.booking_travel_admin
  add constraint booking_travel_admin_flight_status_check
  check (flight_status in ('NOT_STARTED','ARRANGEMENT_PENDING','CUSTOMER_OPTIONS_PENDING','ITINERARY_PROPOSED','BOOKED','CANCELLED','NOT_REQUIRED')),
  add constraint booking_travel_admin_ticket_status_check
  check (ticket_status in ('NOT_ISSUED','PENDING','ISSUED','CANCELLED')),
  add constraint booking_travel_admin_visa_documents_status_check
  check (visa_documents_status in ('NOT_STARTED','PENDING','RECEIVED','INCOMPLETE','NOT_REQUIRED'));

create or replace function public.validate_ramadan_departure_request()
returns trigger
language plpgsql
set search_path = public, pg_temp
as $$
declare
  v_package_slug text;
  v_departure public.departures%rowtype;
begin
  select slug into v_package_slug
  from public.packages
  where id = new.package_id;

  if v_package_slug = 'ramadan-umrah' then
    if new.departure_id is null then
      raise exception 'A Ramadan departure must be selected.' using errcode = '22023';
    end if;

    select * into v_departure
    from public.departures
    where id = new.departure_id;

    if not found
       or v_departure.package_id <> new.package_id
       or v_departure.seasonal_key <> 'ramadan-1448'
       or v_departure.request_enabled is not true
       or v_departure.status <> 'OPEN'
       or v_departure.departure_date < current_date then
      raise exception 'Selected Ramadan departure is not available for requests.' using errcode = '22023';
    end if;
  end if;

  return new;
end;
$$;

drop trigger if exists journey_requests_validate_ramadan_departure on public.journey_requests;
create trigger journey_requests_validate_ramadan_departure
before insert or update of package_id, departure_id
on public.journey_requests
for each row execute function public.validate_ramadan_departure_request();

revoke all on function public.validate_ramadan_departure_request() from public, anon, authenticated;
grant execute on function public.validate_ramadan_departure_request() to service_role;
