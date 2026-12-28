begin;

-- Hide SIGNATURE without deleting its package record or features.
update public.packages
set active = false,
    updated_at = now()
where slug = 'signature';

-- Close any previously linked SIGNATURE departures.
update public.departures
set status = 'CLOSED',
    request_enabled = false,
    updated_at = now()
where package_id = (select id from public.packages where slug = 'signature')
  and status = 'OPEN'
  and departure_date >= current_date;

-- Replace the obsolete train feature on the retained ELITE package record.
update public.package_features
set feature = 'Private Hyundai Staria for the group'
where package_id = (select id from public.packages where slug = 'elite')
  and feature = 'Haramain Train';

-- Keep the visa application and insurance inclusions visible with their legal caveats.
insert into public.package_features (package_id, feature, sort_order)
select p.id, v.feature, v.sort_order
from public.packages p
cross join (values
  ('Saudi tourist visa application arrangements (subject to eligibility and official approval)', 12),
  ('Travel health insurance (subject to policy terms, limits and exclusions)', 13)
) as v(feature, sort_order)
where p.slug = 'elite'
  and not exists (
    select 1 from public.package_features pf
    where pf.package_id = p.id and pf.feature = v.feature
  );

-- The public January offer is the renamed ELITE configuration.
update public.packages
set name = 'January Special',
    price = 2450,
    currency = 'USD',
    active = true,
    positioning = 'January 2027 special: 13 days / 12 nights, premium accommodation and a private Hyundai Staria arranged for the group for included journey movements.',
    duration_days = 13,
    duration_nights = 12,
    updated_at = now()
where slug = 'elite';

-- Publish the five approved January 2027 departure dates for the January Special.
insert into public.departures (
  departure_date, duration_nights, group_size, max_groups, status, public_label,
  package_id, seasonal_key, expected_return_date, request_enabled, capacity_guests
)
select
  d.departure_date, 12, 8, null, 'OPEN',
  to_char(d.departure_date, 'FMMonth FMDD, YYYY'),
  p.id, null, d.departure_date + 12, true, 8
from public.packages p
cross join (values
  (date '2027-01-01'),
  (date '2027-01-05'),
  (date '2027-01-10'),
  (date '2027-01-15'),
  (date '2027-01-20')
) as d(departure_date)
where p.slug = 'elite'
on conflict (departure_date) do update set
  duration_nights = excluded.duration_nights,
  group_size = excluded.group_size,
  max_groups = excluded.max_groups,
  status = excluded.status,
  public_label = excluded.public_label,
  package_id = excluded.package_id,
  seasonal_key = excluded.seasonal_key,
  expected_return_date = excluded.expected_return_date,
  request_enabled = excluded.request_enabled,
  capacity_guests = excluded.capacity_guests,
  updated_at = now();

-- Fail safely on an existing populated package catalog, while allowing a fresh
-- database to receive the approved values from supabase/seed.sql after migrations.
do $$
begin
  if exists (select 1 from public.packages) then
    if not exists (
      select 1 from public.packages
      where slug = 'elite' and name = 'January Special'
        and active = true and price = 2450 and currency = 'USD'
        and duration_days = 13 and duration_nights = 12
    ) then
      raise exception 'January Special package configuration was not updated';
    end if;

    if (select count(*) from public.departures where departure_date in (date '2027-01-01',date '2027-01-05',date '2027-01-10',date '2027-01-15',date '2027-01-20') and request_enabled = true and status = 'OPEN' and duration_nights = 12 and package_id = (select id from public.packages where slug = 'elite') and expected_return_date = departure_date + 12) <> 5 then
      raise exception 'All five January 2027 departures must be requestable for 12 nights';
    end if;

    if exists (
      select 1 from public.packages
      where slug = 'signature' and active = true
    ) then
      raise exception 'SIGNATURE package must remain inactive during the January campaign';
    end if;

    if exists (
      select 1
      from public.package_features pf
      join public.packages p on p.id = pf.package_id
      where p.slug = 'elite' and pf.feature ilike '%train%'
    ) then
      raise exception 'ELITE package must not retain train features for the January campaign';
    end if;
  end if;
end;
$$;

commit;
