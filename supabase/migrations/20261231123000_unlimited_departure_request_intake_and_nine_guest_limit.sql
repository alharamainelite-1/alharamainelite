-- Every customer request accepts 1–9 guests, regardless of package.
-- A departure's operational/group capacity must never cap customer request intake.
-- Group formation and resource capacity remain separate, staff-managed workflows.

CREATE OR REPLACE FUNCTION public.create_journey_request_without_idempotency(
  p_full_name text,
  p_whatsapp text,
  p_email text,
  p_country text,
  p_city text,
  p_preferred_language text,
  p_package_slug text,
  p_guest_count integer,
  p_expected_travel_date date,
  p_expected_period_start date,
  p_expected_period_end date,
  p_expected_period_label text,
  p_additional_notes text,
  p_lead_source text DEFAULT 'PUBLIC'::text,
  p_partner_slug text DEFAULT NULL::text,
  p_departure_id uuid DEFAULT NULL::uuid
)
RETURNS TABLE(reference text, booking_id text, estimated_total numeric, currency character, departure_date date)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $function$
DECLARE
  v_package public.packages%rowtype;
  v_departure public.departures%rowtype;
  v_customer_id uuid;
  v_request_id uuid;
  v_reference text;
  v_booking_id text;
  v_total numeric(12,2);
  v_source text := coalesce(nullif(trim(p_lead_source), ''), 'PUBLIC');
  v_partner_id uuid;
  v_existing_partner_id uuid;
  v_expiry timestamptz;
  v_partner_status text;
  v_partner_slug text := nullif(lower(trim(coalesce(p_partner_slug, ''))), '');
BEGIN
  IF v_source NOT IN ('PUBLIC', 'WOMENS_UMRAH') THEN
    RAISE EXCEPTION 'Invalid lead source';
  END IF;
  IF p_full_name IS NULL OR char_length(trim(p_full_name)) NOT BETWEEN 2 AND 120 THEN
    RAISE EXCEPTION 'Invalid full name';
  END IF;
  IF p_whatsapp IS NULL OR char_length(trim(p_whatsapp)) NOT BETWEEN 7 AND 30 THEN
    RAISE EXCEPTION 'Invalid WhatsApp number';
  END IF;
  IF p_email IS NOT NULL AND char_length(trim(p_email)) > 160 THEN
    RAISE EXCEPTION 'Invalid email';
  END IF;
  IF p_country IS NULL OR char_length(trim(p_country)) NOT BETWEEN 2 AND 80 THEN
    RAISE EXCEPTION 'Invalid country';
  END IF;
  IF p_city IS NOT NULL AND char_length(trim(p_city)) > 80 THEN
    RAISE EXCEPTION 'Invalid city';
  END IF;
  IF p_additional_notes IS NOT NULL AND char_length(p_additional_notes) > 2000 THEN
    RAISE EXCEPTION 'Additional notes are too long';
  END IF;
  IF p_guest_count IS NULL OR p_guest_count < 1 OR p_guest_count > 9 THEN
    RAISE EXCEPTION 'Guest count must be between 1 and 9';
  END IF;
  IF p_expected_period_label IS NOT NULL AND char_length(trim(p_expected_period_label)) > 120 THEN
    RAISE EXCEPTION 'Expected period is too long';
  END IF;
  IF p_expected_period_start IS NOT NULL
    AND p_expected_period_end IS NOT NULL
    AND p_expected_period_end < p_expected_period_start THEN
    RAISE EXCEPTION 'Expected period end must be after start';
  END IF;
  IF p_preferred_language NOT IN ('en', 'so', 'ar') THEN
    RAISE EXCEPTION 'Invalid language';
  END IF;

  SELECT * INTO v_package
  FROM public.packages
  WHERE slug = p_package_slug AND active = true
  LIMIT 1;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Selected package is unavailable';
  END IF;

  v_total := v_package.price * p_guest_count;

  IF p_departure_id IS NOT NULL THEN
    SELECT * INTO v_departure
    FROM public.departures d
    WHERE d.id = p_departure_id
      AND d.status = 'OPEN'
      AND d.request_enabled = true
      AND d.package_id = v_package.id
      AND d.departure_date >= (now() AT TIME ZONE 'Asia/Riyadh')::date
    FOR UPDATE;

    IF NOT FOUND THEN
      RAISE EXCEPTION 'Selected departure is no longer available for this package';
    END IF;

    -- Intentionally do not aggregate existing requests or enforce capacity_guests.
    -- A published departure may receive any number of independent customer requests.
    -- Operational capacity is managed later when staff form groups and assign resources.
    p_expected_travel_date := v_departure.departure_date;
    p_expected_period_start := v_departure.departure_date;
    p_expected_period_end := v_departure.departure_date + v_departure.duration_nights;
    p_expected_period_label := to_char(v_departure.departure_date, 'FMMonth DD, YYYY');
  ELSIF p_expected_travel_date IS NULL
    AND nullif(trim(coalesce(p_expected_period_label, '')), '') IS NULL
    AND p_expected_period_start IS NULL THEN
    RAISE EXCEPTION 'Expected travel date or period is required';
  END IF;

  SELECT id, influencer_partner_id, influencer_attribution_expires_at
  INTO v_customer_id, v_existing_partner_id, v_expiry
  FROM public.customers
  WHERE whatsapp = trim(p_whatsapp)
  ORDER BY created_at DESC
  LIMIT 1;

  IF v_customer_id IS NULL THEN
    IF v_partner_slug IS NOT NULL THEN
      SELECT id INTO v_partner_id
      FROM public.influencer_partners
      WHERE slug = v_partner_slug AND status IN ('PENDING', 'ACTIVE')
      LIMIT 1;
    END IF;

    INSERT INTO public.customers (
      full_name, whatsapp, email, country, city, preferred_language,
      influencer_partner_id, influencer_attribution_expires_at
    )
    VALUES (
      trim(p_full_name), trim(p_whatsapp), nullif(trim(p_email), ''),
      trim(p_country), nullif(trim(p_city), ''), p_preferred_language,
      v_partner_id, CASE WHEN v_partner_id IS NOT NULL THEN now() + interval '30 days' ELSE NULL END
    )
    RETURNING id INTO v_customer_id;
  ELSE
    v_partner_id := v_existing_partner_id;

    IF v_partner_id IS NOT NULL THEN
      SELECT status INTO v_partner_status
      FROM public.influencer_partners
      WHERE id = v_partner_id;

      IF v_expiry IS NOT NULL AND v_expiry <= now() THEN
        v_partner_id := NULL;
      ELSIF v_partner_status NOT IN ('PENDING', 'ACTIVE') THEN
        v_partner_id := NULL;
      ELSIF v_expiry IS NULL THEN
        v_expiry := now() + interval '30 days';
      END IF;
    END IF;

    IF v_partner_id IS NULL AND v_partner_slug IS NOT NULL THEN
      SELECT id INTO v_partner_id
      FROM public.influencer_partners
      WHERE slug = v_partner_slug AND status IN ('PENDING', 'ACTIVE')
      LIMIT 1;

      IF v_partner_id IS NOT NULL THEN
        v_expiry := now() + interval '30 days';
      ELSE
        v_expiry := NULL;
      END IF;
    ELSIF v_partner_id IS NULL THEN
      v_expiry := NULL;
    END IF;

    UPDATE public.customers
    SET full_name = trim(p_full_name),
        email = coalesce(nullif(trim(p_email), ''), email),
        country = trim(p_country),
        city = nullif(trim(p_city), ''),
        preferred_language = p_preferred_language,
        influencer_partner_id = v_partner_id,
        influencer_attribution_expires_at = v_expiry,
        updated_at = now()
    WHERE id = v_customer_id;
  END IF;

  v_reference := 'HE-' || to_char(current_date, 'YYYY') || '-' || lpad(nextval('public.request_number_seq')::text, 5, '0');

  INSERT INTO public.journey_requests (
    reference, customer_id, package_id, guest_count, expected_travel_date,
    expected_period_start, expected_period_end, expected_period_label,
    estimated_total, currency, additional_notes, lead_source,
    influencer_partner_id, departure_id
  )
  VALUES (
    v_reference, v_customer_id, v_package.id, p_guest_count, p_expected_travel_date,
    p_expected_period_start, p_expected_period_end, nullif(trim(p_expected_period_label), ''),
    v_total, v_package.currency, nullif(trim(p_additional_notes), ''), v_source,
    (SELECT influencer_partner_id FROM public.customers WHERE id = v_customer_id),
    p_departure_id
  )
  RETURNING id INTO v_request_id;

  v_booking_id := 'HE-' || to_char(current_date, 'YYYY') || '-' || lpad(nextval('public.booking_number_seq')::text, 5, '0');

  INSERT INTO public.bookings (
    booking_id, request_id, customer_id, package_id, guest_count, total_amount,
    currency, status, payment_status, expected_travel_date, expected_period_start,
    expected_period_end, notes, lead_source, influencer_partner_id, departure_id
  )
  VALUES (
    v_booking_id, v_request_id, v_customer_id, v_package.id, p_guest_count, v_total,
    v_package.currency, 'NEW_REQUEST', 'NOT_REQUESTED', p_expected_travel_date,
    p_expected_period_start, p_expected_period_end, nullif(trim(p_additional_notes), ''),
    v_source, (SELECT influencer_partner_id FROM public.customers WHERE id = v_customer_id),
    p_departure_id
  );

  RETURN QUERY SELECT v_reference, v_booking_id, v_total, v_package.currency, v_departure.departure_date;
END;
$function$;

COMMENT ON FUNCTION public.create_journey_request_without_idempotency(
  text, text, text, text, text, text, text, integer, date, date, date, text, text, text, text, uuid
) IS 'Accepts 1–9 guests for every package. Departure request intake is unlimited; operational group and resource capacity is managed separately.';


-- Keep the package-level trigger aligned with the public 1–9 guest request contract.
-- Private bookings without a public package retain their existing eight-guest limit.
CREATE OR REPLACE FUNCTION public.validate_package_guest_count()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = pg_catalog, public
AS $function$
DECLARE
  v_package_slug text;
  v_max_guests integer;
BEGIN
  IF new.package_id IS NULL AND TG_TABLE_NAME = 'bookings' THEN
    v_max_guests := 8;
  ELSE
    SELECT p.slug INTO v_package_slug
    FROM public.packages p
    WHERE p.id = new.package_id;

    IF NOT FOUND THEN
      RAISE EXCEPTION 'Selected package is unavailable.' USING errcode = '23503';
    END IF;

    v_max_guests := 9;
  END IF;

  IF new.guest_count IS NULL OR new.guest_count < 1 OR new.guest_count > v_max_guests THEN
    RAISE EXCEPTION 'Guest count exceeds the limit for this package.' USING errcode = '23514';
  END IF;

  RETURN new;
END;
$function$;

REVOKE ALL ON FUNCTION public.validate_package_guest_count() FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.validate_package_guest_count() TO service_role;


-- Prevent a private booking from being attached to a shared group through a
-- direct API/RPC call. The UI already omits private bookings; enforce the rule
-- at the database boundary as well.
CREATE OR REPLACE FUNCTION public.assign_booking_to_group_atomic(
  p_group_id uuid,
  p_booking_id uuid,
  p_staff_id uuid
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $function$
DECLARE
  v_group public.groups%rowtype;
  v_booking public.bookings%rowtype;
  v_existing uuid;
  v_used integer;
  v_member public.group_members%rowtype;
  v_package_slug text;
  v_group_limit integer;
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = p_staff_id
      AND role IN ('SUPER_ADMIN'::app_role, 'OPERATIONS_MANAGER'::app_role)
  ) THEN
    RAISE EXCEPTION USING errcode = '42501', message = 'Group assignment access required';
  END IF;

  SELECT * INTO v_group FROM public.groups WHERE id = p_group_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION USING errcode = 'P0002', message = 'Group not found';
  END IF;
  IF v_group.status NOT IN ('PLANNING', 'READY') THEN
    RAISE EXCEPTION USING errcode = '23514', message = 'Group is not open for assignments';
  END IF;

  SELECT * INTO v_booking
  FROM public.bookings
  WHERE id = p_booking_id AND archived_at IS NULL
  FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION USING errcode = 'P0002', message = 'Booking not found';
  END IF;
  IF v_booking.status <> 'CONFIRMED' THEN
    RAISE EXCEPTION USING errcode = '23514', message = 'Only confirmed bookings can be assigned to a group';
  END IF;
  IF v_booking.payment_status <> 'RECEIVED' THEN
    RAISE EXCEPTION USING errcode = '23514', message = 'Booking payment must be fully received before group assignment';
  END IF;
  IF coalesce(v_booking.journey_preference, 'SHARED') = 'PRIVATE'
    OR v_booking.group_matching_status = 'PRIVATE_JOURNEY' THEN
    RAISE EXCEPTION USING errcode = '23514', message = 'Private journeys cannot be assigned to shared groups';
  END IF;
  IF v_booking.package_id <> v_group.package_id THEN
    RAISE EXCEPTION USING errcode = '23514', message = 'Booking and group packages do not match';
  END IF;

  SELECT slug INTO v_package_slug FROM public.packages WHERE id = v_group.package_id;
  v_group_limit := least(v_group.capacity, CASE WHEN v_package_slug = 'ramadan-umrah' THEN 9 ELSE 8 END);

  IF v_group.departure_id IS NOT NULL THEN
    IF v_booking.departure_id IS NOT NULL AND v_booking.departure_id <> v_group.departure_id THEN
      RAISE EXCEPTION USING errcode = '23514', message = 'Booking and group departure dates do not match';
    END IF;
    IF v_booking.departure_id IS NULL AND v_booking.expected_travel_date IS NOT NULL THEN
      IF v_booking.expected_travel_date <> (SELECT departure_date FROM public.departures WHERE id = v_group.departure_id) THEN
        RAISE EXCEPTION USING errcode = '23514', message = 'Booking expected date does not match group departure';
      END IF;
    ELSIF v_booking.departure_id IS NULL AND v_booking.expected_period_start IS NOT NULL THEN
      IF (SELECT departure_date FROM public.departures WHERE id = v_group.departure_id) < v_booking.expected_period_start
        OR (v_booking.expected_period_end IS NOT NULL AND (SELECT departure_date FROM public.departures WHERE id = v_group.departure_id) > v_booking.expected_period_end) THEN
        RAISE EXCEPTION USING errcode = '23514', message = 'Booking travel period does not match group departure';
      END IF;
    ELSIF v_booking.departure_id IS NULL THEN
      RAISE EXCEPTION USING errcode = '23514', message = 'Booking needs a travel date or period before group assignment';
    END IF;
  ELSE
    IF v_booking.expected_travel_date IS NULL AND v_booking.expected_period_start IS NULL THEN
      RAISE EXCEPTION USING errcode = '23514', message = 'Booking needs a travel period before group assignment';
    END IF;
    IF v_group.departure_period_start IS NOT NULL
      AND coalesce(v_booking.expected_period_end, v_booking.expected_travel_date, v_booking.expected_period_start) < v_group.departure_period_start THEN
      RAISE EXCEPTION USING errcode = '23514', message = 'Booking travel period does not match group';
    END IF;
    IF v_group.departure_period_end IS NOT NULL
      AND coalesce(v_booking.expected_period_start, v_booking.expected_travel_date) > v_group.departure_period_end THEN
      RAISE EXCEPTION USING errcode = '23514', message = 'Booking travel period does not match group';
    END IF;
  END IF;

  SELECT id INTO v_existing FROM public.group_members WHERE booking_id = p_booking_id LIMIT 1;
  IF v_existing IS NOT NULL THEN
    RAISE EXCEPTION USING errcode = '23505', message = 'Booking is already assigned to a group';
  END IF;

  SELECT coalesce(sum(guest_count), 0)::integer INTO v_used
  FROM public.group_members WHERE group_id = p_group_id;
  IF v_used + v_booking.guest_count > v_group_limit THEN
    RAISE EXCEPTION USING errcode = '23514', message = 'Group capacity exceeded';
  END IF;

  INSERT INTO public.group_members(group_id, booking_id, guest_count, approved_by, approved_at)
  VALUES (p_group_id, p_booking_id, v_booking.guest_count, p_staff_id, now())
  RETURNING * INTO v_member;

  INSERT INTO public.audit_logs(actor_id, action, entity_type, entity_id, after_data)
  VALUES (p_staff_id, 'BOOKING_ADDED_TO_GROUP', 'group_member', v_member.id, to_jsonb(v_member));

  RETURN jsonb_build_object('member', to_jsonb(v_member));
END;
$function$;

COMMENT ON FUNCTION public.assign_booking_to_group_atomic(uuid, uuid, uuid)
IS 'Atomically assigns confirmed paid shared bookings to a compatible group; private journeys are rejected at the database boundary.';
