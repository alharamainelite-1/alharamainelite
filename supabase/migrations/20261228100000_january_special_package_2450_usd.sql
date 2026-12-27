begin;

-- January 2027 public offer: preserve package records while hiding SIGNATURE
-- from public requests and applying the approved USD price to ELITE.
update public.packages
set active = false,
    updated_at = now()
where slug = 'signature';

-- Prevent any previously linked SIGNATURE departures from remaining requestable.
update public.departures d
set status = 'CLOSED', request_enabled = false
where d.package_id = (select id from public.packages where slug = 'signature');

-- Replace the obsolete train feature on the retained ELITE package record.
update public.package_features pf
set feature = 'Private Hyundai Staria for the group'
where pf.package_id = (select id from public.packages where slug = 'elite')
  and pf.feature = 'Haramain Train';

update public.packages
set
  name = 'January Special',
  name = 'JANUARY SPECIAL',
  price = 2450,
  currency = 'USD',
  active = true,
  positioning = 'January 2027 special: ELITE-level accommodation and a private Hyundai Staria arranged for the group for included journey movements.',
  updated_at = now()
where slug = 'elite';

-- Fail the release if either expected package record is missing.
do $
begin
  if not exists (select 1 from public.packages where slug = 'elite' and active = true and price = 2450 and currency = 'USD') then
    raise exception 'January Special package configuration was not updated';
  end if;
  if exists (select 1 from public.packages where slug = 'signature' and active = true) then
    raise exception 'SIGNATURE package must remain inactive during the January campaign';
  end if;
end;
$;

commit;
