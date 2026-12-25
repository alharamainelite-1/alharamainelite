-- Ramadan departures accept unlimited requests; group limits are enforced per group.
alter table public.groups drop constraint if exists groups_capacity_check;
alter table public.groups add constraint groups_capacity_check check (capacity between 1 and 9);
alter table public.group_members drop constraint if exists group_members_guest_count_check;
alter table public.group_members add constraint group_members_guest_count_check check (guest_count between 1 and 9);

create or replace function public.validate_ramadan_departure_request()
returns trigger
language plpgsql
set search_path = public, pg_temp
as $$
declare
  v_package_slug text;
  v_departure public.departures%rowtype;
begin
  select slug into v_package_slug from public.packages where id = new.package_id;
  if v_package_slug = 'ramadan-umrah' then
    if new.departure_id is null then
      raise exception 'A Ramadan departure must be selected.' using errcode = '22023';
    end if;
    select * into v_departure from public.departures where id = new.departure_id for update;
    if not found
       or v_departure.package_id <> new.package_id
       or v_departure.seasonal_key <> 'ramadan-1448'
       or v_departure.request_enabled is not true
       or v_departure.status <> 'OPEN'
       or v_departure.departure_date < current_date then
      raise exception 'Selected Ramadan departure is not available for requests.' using errcode = '22023';
    end if;
    -- No guest or group capacity is enforced at departure level.
  end if;
  return new;
end;
$$;

create or replace function public.assign_booking_to_group_atomic(p_group_id uuid, p_booking_id uuid, p_staff_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $function$
declare
  v_group public.groups%rowtype;
  v_booking public.bookings%rowtype;
  v_existing uuid;
  v_used integer;
  v_member public.group_members%rowtype;
  v_package_slug text;
  v_group_limit integer;
begin
  if not exists (select 1 from public.profiles where id = p_staff_id and role in ('SUPER_ADMIN'::app_role, 'OPERATIONS_MANAGER'::app_role)) then
    raise exception using errcode = '42501', message = 'Group assignment access required';
  end if;
  select * into v_group from public.groups where id = p_group_id for update;
  if not found then raise exception using errcode = 'P0002', message = 'Group not found'; end if;
  if v_group.status not in ('PLANNING', 'READY') then raise exception using errcode = '23514', message = 'Group is not open for assignments'; end if;
  select * into v_booking from public.bookings where id = p_booking_id and archived_at is null for update;
  if not found then raise exception using errcode = 'P0002', message = 'Booking not found'; end if;
  if v_booking.status <> 'CONFIRMED' then raise exception using errcode = '23514', message = 'Only confirmed bookings can be assigned to a group'; end if;
  if v_booking.payment_status <> 'RECEIVED' then raise exception using errcode = '23514', message = 'Booking payment must be fully received before group assignment'; end if;
  if v_booking.package_id <> v_group.package_id then raise exception using errcode = '23514', message = 'Booking and group packages do not match'; end if;
  select slug into v_package_slug from public.packages where id = v_group.package_id;
  v_group_limit := least(v_group.capacity, case when v_package_slug = 'ramadan-umrah' then 9 else 8 end);
  if v_group.departure_id is not null then
    if v_booking.departure_id is not null and v_booking.departure_id <> v_group.departure_id then raise exception using errcode = '23514', message = 'Booking and group departure dates do not match'; end if;
    if v_booking.departure_id is null and v_booking.expected_travel_date is not null then
      if v_booking.expected_travel_date <> (select departure_date from public.departures where id = v_group.departure_id) then raise exception using errcode = '23514', message = 'Booking expected date does not match group departure'; end if;
    elsif v_booking.departure_id is null and v_booking.expected_period_start is not null then
      if (select departure_date from public.departures where id = v_group.departure_id) < v_booking.expected_period_start
         or (v_booking.expected_period_end is not null and (select departure_date from public.departures where id = v_group.departure_id) > v_booking.expected_period_end) then raise exception using errcode = '23514', message = 'Booking travel period does not match group departure'; end if;
    elsif v_booking.departure_id is null then raise exception using errcode = '23514', message = 'Booking needs a travel date or period before group assignment'; end if;
  else
    if v_booking.expected_travel_date is null and v_booking.expected_period_start is null then raise exception using errcode = '23514', message = 'Booking needs a travel period before group assignment'; end if;
    if v_group.departure_period_start is not null and coalesce(v_booking.expected_period_end, v_booking.expected_travel_date, v_booking.expected_period_start) < v_group.departure_period_start then raise exception using errcode = '23514', message = 'Booking travel period does not match group'; end if;
    if v_group.departure_period_end is not null and coalesce(v_booking.expected_period_start, v_booking.expected_travel_date) > v_group.departure_period_end then raise exception using errcode = '23514', message = 'Booking travel period does not match group'; end if;
  end if;
  select id into v_existing from public.group_members where booking_id = p_booking_id limit 1;
  if v_existing is not null then raise exception using errcode = '23505', message = 'Booking is already assigned to a group'; end if;
  select coalesce(sum(guest_count), 0)::integer into v_used from public.group_members where group_id = p_group_id;
  if v_used + v_booking.guest_count > v_group_limit then raise exception using errcode = '23514', message = 'Group capacity exceeded'; end if;
  insert into public.group_members (group_id, booking_id, guest_count, approved_by, approved_at) values (p_group_id, p_booking_id, v_booking.guest_count, p_staff_id, now()) returning * into v_member;
  insert into public.audit_logs (actor_id, action, entity_type, entity_id, after_data) values (p_staff_id, 'BOOKING_ADDED_TO_GROUP', 'group_member', v_member.id, to_jsonb(v_member));
  return jsonb_build_object('member', to_jsonb(v_member));
end;
$function$;

revoke all on function public.validate_ramadan_departure_request() from public, anon, authenticated;
grant execute on function public.validate_ramadan_departure_request() to service_role;
revoke all on function public.assign_booking_to_group_atomic(uuid,uuid,uuid) from public, anon, authenticated;
grant execute on function public.assign_booking_to_group_atomic(uuid,uuid,uuid) to service_role;
