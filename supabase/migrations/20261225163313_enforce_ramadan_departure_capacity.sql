create or replace function public.validate_ramadan_departure_request()
returns trigger
language plpgsql
set search_path = public, pg_temp
as $$
declare
  v_package_slug text;
  v_departure public.departures%rowtype;
  v_reserved_guests integer := 0;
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
    where id = new.departure_id
    for update;

    if not found
       or v_departure.package_id <> new.package_id
       or v_departure.seasonal_key <> 'ramadan-1448'
       or v_departure.request_enabled is not true
       or v_departure.capacity_guests is null
       or v_departure.status <> 'OPEN'
       or v_departure.departure_date < current_date then
      raise exception 'Selected Ramadan departure is not available for requests.' using errcode = '22023';
    end if;

    select coalesce(sum(jr.guest_count),0)::integer
    into v_reserved_guests
    from public.journey_requests jr
    where jr.departure_id = new.departure_id
      and jr.status::text <> 'CANCELLED'
      and (tg_op = 'INSERT' or jr.id <> new.id);

    if v_reserved_guests + new.guest_count > v_departure.capacity_guests then
      raise exception 'Selected Ramadan departure has reached its configured request capacity.' using errcode = '22023';
    end if;
  end if;

  return new;
end;
$$;

revoke all on function public.validate_ramadan_departure_request() from public, anon, authenticated;
grant execute on function public.validate_ramadan_departure_request() to service_role;
