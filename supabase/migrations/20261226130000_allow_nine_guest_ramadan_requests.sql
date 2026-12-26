-- Allow Ramadan requests for up to nine guests while preserving the 1–8 limit for every other package.
-- Table constraints permit the Ramadan maximum; a package-aware trigger enforces the per-package contract.

alter table public.journey_requests
  drop constraint if exists journey_requests_guest_count_check;
alter table public.journey_requests
  add constraint journey_requests_guest_count_check
  check (guest_count between 1 and 9) not valid;
alter table public.journey_requests
  validate constraint journey_requests_guest_count_check;

alter table public.bookings
  drop constraint if exists bookings_guest_count_check;
alter table public.bookings
  add constraint bookings_guest_count_check
  check (guest_count between 1 and 9) not valid;
alter table public.bookings
  validate constraint bookings_guest_count_check;

create or replace function public.validate_package_guest_count()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $function$
declare
  v_package_slug text;
  v_max_guests integer;
begin
  if new.package_id is null and tg_table_name = 'bookings' then
    -- Custom private Family & Friends bookings intentionally have no public package.
    v_max_guests := 8;
  else
    select p.slug into v_package_slug
    from public.packages p
    where p.id = new.package_id;

    if not found then
      raise exception 'Selected package is unavailable.' using errcode = '23503';
    end if;

    v_max_guests := case when v_package_slug = 'ramadan-umrah' then 9 else 8 end;
  end if;
  if new.guest_count is null or new.guest_count < 1 or new.guest_count > v_max_guests then
    raise exception 'Guest count exceeds the limit for this package.' using errcode = '23514';
  end if;

  return new;
end;
$function$;

drop trigger if exists journey_requests_validate_package_guest_count on public.journey_requests;
create trigger journey_requests_validate_package_guest_count
before insert or update of package_id, guest_count
on public.journey_requests
for each row execute function public.validate_package_guest_count();

drop trigger if exists bookings_validate_package_guest_count on public.bookings;
create trigger bookings_validate_package_guest_count
before insert or update of package_id, guest_count
on public.bookings
for each row execute function public.validate_package_guest_count();

-- Small Ramadan parties must remain eligible for shared group matching.
-- Keep the pre-existing behavior for all non-Ramadan packages.
do $migration$
declare
  v_signature regprocedure := 'public.create_journey_request(text,text,text,text,text,text,text,integer,date,date,date,text,text,text,text,uuid,uuid,text)'::regprocedure;
  v_definition text;
  v_old text := 'if p_guest_count < 5 then';
  v_new text := 'if p_guest_count < 5 and p_package_slug <> ''ramadan-umrah'' then';
begin
  v_definition := pg_get_functiondef(v_signature);
  if position(v_old in v_definition) = 0 then
    raise exception 'Expected small-party preference rule was not found; refusing to alter function.';
  end if;
  v_definition := replace(v_definition, v_old, v_new);
  execute v_definition;
end;
$migration$;

revoke all on function public.validate_package_guest_count() from public, anon, authenticated;
grant execute on function public.validate_package_guest_count() to service_role;
