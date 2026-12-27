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
where package_id = (select id from public.packages where slug = 'signature');

-- Replace the obsolete train feature on the retained ELITE package record.
update public.package_features
set feature = 'Private Hyundai Staria for the group'
where package_id = (select id from public.packages where slug = 'elite')
  and feature = 'Haramain Train';

-- The public January offer is the renamed ELITE configuration.
update public.packages
set name = 'January Special',
    price = 2450,
    currency = 'USD',
    active = true,
    positioning = 'January 2027 special: ELITE-level accommodation and a private Hyundai Staria arranged for the group for included journey movements.',
    updated_at = now()
where slug = 'elite';

-- Fail safely on an existing populated package catalog, while allowing a fresh
-- database to receive the approved values from supabase/seed.sql after migrations.
do $$
begin
  if exists (select 1 from public.packages) then
    if not exists (
      select 1 from public.packages
      where slug = 'elite' and name = 'January Special'
        and active = true and price = 2450 and currency = 'USD'
    ) then
      raise exception 'January Special package configuration was not updated';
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
