create or replace function public.sync_ramadan_request_stage_from_booking()
returns trigger
language plpgsql
set search_path = public, pg_temp
as $$
begin
  update public.journey_requests jr
  set ramadan_stage = case new.status::text
    when 'NEW_REQUEST' then 'NEW_REQUEST'
    when 'CONTACTED' then 'CONTACTED'
    when 'DETAILS_PENDING' then 'WAITING_FOR_CUSTOMER'
    when 'PAYMENT_PENDING' then 'AWAITING_PAYMENT'
    when 'PAYMENT_RECEIVED' then 'ARRANGEMENTS_IN_PROGRESS'
    when 'CONFIRMED' then 'CONFIRMED'
    when 'PREPARING' then 'CONFIRMED'
    when 'ACTIVE' then 'CONFIRMED'
    when 'COMPLETED' then 'CONFIRMED'
    when 'CANCELLED' then 'CANCELLED'
    else jr.ramadan_stage
  end,
  updated_at = now()
  where jr.id = new.request_id
    and exists (
      select 1 from public.packages p
      where p.id = jr.package_id and p.slug = 'ramadan-umrah'
    )
    and new.request_id is not null;

  return new;
end;
$$;

drop trigger if exists bookings_sync_ramadan_request_stage on public.bookings;
create trigger bookings_sync_ramadan_request_stage
after insert or update of status on public.bookings
for each row execute function public.sync_ramadan_request_stage_from_booking();

revoke all on function public.sync_ramadan_request_stage_from_booking() from public, anon, authenticated;
grant execute on function public.sync_ramadan_request_stage_from_booking() to service_role;
