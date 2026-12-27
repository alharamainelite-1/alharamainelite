insert into public.packages (slug,name,price,currency,positioning,active,duration_days,duration_nights) values
('signature','Signature',2000,'USD','Premium comfort and a complete Umrah journey.',false,10,9),
('elite','January Special',2450,'USD','January 2027 special: 13 days / 12 nights, premium accommodation and a private Hyundai Staria arranged for the group.',true,13,12)
on conflict (slug) do update set name=excluded.name, price=excluded.price, currency=excluded.currency, positioning=excluded.positioning, active=excluded.active, duration_days=excluded.duration_days, duration_nights=excluded.duration_nights;

insert into public.package_features (package_id,feature,sort_order) select p.id,v.feature,v.sort_order from public.packages p cross join (values
('Premium hotels in Makkah & Madinah',1),('Daily breakfast',2),('Private transportation as per itinerary',3),('Makkah ziyarat',4),('Madinah ziyarat',5),('Jeddah experience',6),('Museums & cultural experiences as applicable',7),('SIM card with internet',8),('Journey host / support',9),('Small group structure',10)
) v(feature,sort_order) where p.slug='signature' and not exists (select 1 from public.package_features pf where pf.package_id=p.id and pf.feature=v.feature);
insert into public.package_features (package_id,feature,sort_order) select p.id,v.feature,v.sort_order from public.packages p cross join (values
('Luxury hotels',1),('Daily breakfast',2),('Private Hyundai Staria for the group',3),('Private transportation as per itinerary',4),('Guided Makkah ziyarat',5),('Guided Madinah ziyarat',6),('Jeddah experience',7),('Museums & cultural experiences as applicable',8),('SIM card with internet',9),('Journey host / support',10),('Small group structure',11),('Saudi tourist visa application arrangements (subject to eligibility and official approval)',12),('Travel health insurance (subject to policy terms, limits and exclusions)',13)
) v(feature,sort_order) where p.slug='elite' and not exists (select 1 from public.package_features pf where pf.package_id=p.id and pf.feature=v.feature);

insert into public.site_settings(key,value) values
('whatsapp','"+966579120989"'),('tagline','"A JOURNEY WORTH REMEMBERING."'),('group_capacity','{"min":5,"max":8}'),('languages','["en","so","ar"]')
on conflict (key) do update set value=excluded.value;

insert into public.departures (
  departure_date,duration_nights,group_size,max_groups,status,public_label,
  package_id,seasonal_key,expected_return_date,request_enabled,capacity_guests
)
select d.departure_date,12,8,null,'OPEN',to_char(d.departure_date,'FMMonth FMDD, YYYY'),
       p.id,null,d.departure_date + 12,true,8
from public.packages p
cross join (values
  (date '2027-01-01'),
  (date '2027-01-05'),
  (date '2027-01-10'),
  (date '2027-01-15'),
  (date '2027-01-20')
) as d(departure_date)
where p.slug='elite'
on conflict (departure_date) do update set
  duration_nights=excluded.duration_nights,
  group_size=excluded.group_size,
  status=excluded.status,
  public_label=excluded.public_label,
  package_id=excluded.package_id,
  seasonal_key=excluded.seasonal_key,
  expected_return_date=excluded.expected_return_date,
  request_enabled=excluded.request_enabled,
  capacity_guests=excluded.capacity_guests,
  updated_at=now();
