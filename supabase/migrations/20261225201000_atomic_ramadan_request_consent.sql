create or replace function public.create_ramadan_journey_request(
  p_full_name text,
  p_whatsapp text,
  p_email text,
  p_country text,
  p_city text,
  p_preferred_language text,
  p_guest_count integer,
  p_expected_travel_date date,
  p_expected_period_start date,
  p_expected_period_end date,
  p_expected_period_label text,
  p_additional_notes text,
  p_partner_slug text,
  p_departure_id uuid,
  p_idempotency_key uuid,
  p_journey_preference text,
  p_preferred_contact_method text,
  p_contact_consent boolean
)
returns table(reference text, booking_id text, estimated_total numeric, currency text, departure_date date, idempotency_replayed boolean)
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_result record;
  v_package_slug constant text := 'ramadan-umrah';
begin
  if p_contact_consent is not true then
    raise exception 'Customer contact consent is required.' using errcode = '22023';
  end if;
  if p_preferred_contact_method not in ('WHATSAPP','EMAIL','PHONE') then
    raise exception 'Invalid preferred contact method.' using errcode = '22023';
  end if;

  select * into v_result
  from public.create_journey_request(
    p_full_name,
    p_whatsapp,
    p_email,
    p_country,
    p_city,
    p_preferred_language,
    v_package_slug,
    p_guest_count,
    p_expected_travel_date,
    p_expected_period_start,
    p_expected_period_end,
    p_expected_period_label,
    p_additional_notes,
    'PUBLIC',
    p_partner_slug,
    p_departure_id,
    p_idempotency_key,
    p_journey_preference
  );

  update public.journey_requests
  set preferred_contact_method = p_preferred_contact_method,
      contact_consent = true,
      ramadan_stage = 'NEW_REQUEST',
      updated_at = now()
  where reference = v_result.reference
    and package_id = (
      select id from public.packages where slug = v_package_slug
    );

  if not found then
    raise exception 'Unable to save Ramadan request consent.' using errcode = 'P0001';
  end if;

  return query
  select v_result.reference::text,
         v_result.booking_id::text,
         v_result.estimated_total::numeric,
         v_result.currency::text,
         v_result.departure_date::date,
         v_result.idempotency_replayed::boolean;
end;
$$;

revoke all on function public.create_ramadan_journey_request(
  text,text,text,text,text,text,integer,date,date,date,text,text,text,uuid,uuid,text,text,boolean
) from public, anon, authenticated;
grant execute on function public.create_ramadan_journey_request(
  text,text,text,text,text,text,integer,date,date,date,text,text,text,uuid,uuid,text,text,boolean
) to service_role;
