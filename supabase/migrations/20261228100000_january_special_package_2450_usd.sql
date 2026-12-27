begin;

-- January 2027 public offer: preserve package records while hiding SIGNATURE
-- from public requests and applying the approved USD price to ELITE.
update public.packages
set active = false
where slug = 'signature';

update public.packages
set
  price = 2450,
  currency = 'USD',
  active = true,
  positioning = 'January 2027 special: ELITE-level accommodation and a private Hyundai Staria arranged for the group for included journey movements.'
where slug = 'elite';

commit;
