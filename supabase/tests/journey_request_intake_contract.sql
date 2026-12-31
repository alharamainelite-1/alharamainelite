-- Journey request intake contract QA
-- Run ONLY after applying the journey intake migration to a disposable/staging database.
-- The transaction is rolled back; generated sequence values may still advance.
-- Preconditions: at least one active package and one future OPEN/request_enabled departure.

BEGIN;

DO $qa$
DECLARE
  v_package_slug text;
  v_departure_id uuid;
  v_key uuid := gen_random_uuid();
  v_phone text;
  v_first record;
  v_replay record;
  v_rejected boolean := false;
  v_message text;
  v_departure_request record;
  v_ramadan_departure_id uuid;
  v_ramadan_key uuid := gen_random_uuid();
  v_ramadan_first record;
  v_ramadan_replay record;
  v_consent_rejected boolean := false;
  v_ramadan_ten_rejected boolean := false;
  v_private_booking_uuid uuid;
  v_private_test_group_id uuid;
  v_group_manager_id uuid;
  v_private_assignment_rejected boolean := false;
BEGIN
  SELECT p.slug, d.id INTO v_package_slug, v_departure_id
  FROM public.packages p
  JOIN public.departures d ON d.package_id = p.id
  WHERE p.active = true
    AND p.slug <> 'ramadan-umrah'
    AND d.status = 'OPEN'
    AND d.request_enabled = true
    AND d.departure_date >= (now() AT TIME ZONE 'Asia/Riyadh')::date
    -- Require a departure whose operational capacity is below the 18 guests
    -- represented by two independent 9-guest requests, so the test proves
    -- request intake is not blocked by group/resource capacity.
    AND d.capacity_guests IS NOT NULL
    AND d.capacity_guests < 18
  ORDER BY d.departure_date, p.slug
  LIMIT 1;

  IF v_package_slug IS NULL OR v_departure_id IS NULL THEN
    RAISE EXCEPTION 'QA precondition failed: no active package with a future open/request-enabled departure exists.';
  END IF;

  -- 1 guest is accepted, and idempotency replay returns the original request.
  v_phone := '+1999' || substr(md5(gen_random_uuid()::text), 1, 10);
  SELECT * INTO v_first
  FROM public.create_journey_request(
    'QA One Guest', v_phone, NULL, 'QA', 'Test City', 'en',
    v_package_slug, 1, current_date + 30, current_date + 30,
    current_date + 39, 'QA test period', 'Automated rollback QA',
    'PUBLIC', NULL, NULL, v_key, 'PRIVATE'
  );

  SELECT * INTO v_replay
  FROM public.create_journey_request(
    'QA One Guest', v_phone, NULL, 'QA', 'Test City', 'en',
    v_package_slug, 1, current_date + 30, current_date + 30,
    current_date + 39, 'QA test period', 'Automated rollback QA',
    'PUBLIC', NULL, NULL, v_key, 'PRIVATE'
  );

  IF v_first.reference IS NULL
    OR v_replay.idempotency_replayed IS NOT TRUE
    OR v_replay.reference <> v_first.reference
    OR v_replay.booking_id <> v_first.booking_id THEN
    RAISE EXCEPTION 'QA failed: idempotency replay did not return the original request.';
  END IF;

  -- A small party is stored as a private journey and must not be assignable
  -- to a shared group, even if a manager calls the database RPC directly.
  SELECT id INTO v_private_booking_uuid
  FROM public.bookings
  WHERE booking_id = v_first.booking_id;

  SELECT id INTO v_group_manager_id
  FROM public.profiles
  WHERE role IN ('SUPER_ADMIN'::app_role, 'OPERATIONS_MANAGER'::app_role)
  LIMIT 1;

  IF v_private_booking_uuid IS NULL OR v_group_manager_id IS NULL THEN
    RAISE EXCEPTION 'QA precondition failed: a test booking and an authorized group manager are required for private isolation coverage.';
  END IF;

  IF v_private_booking_uuid IS NOT NULL AND v_group_manager_id IS NOT NULL THEN
    UPDATE public.bookings
    SET status = 'CONFIRMED', payment_status = 'RECEIVED'
    WHERE id = v_private_booking_uuid;

    INSERT INTO public.groups (
      group_id, package_id, departure_period_start, departure_period_end, capacity, status
    )
    SELECT
      'QA-' || substr(md5(gen_random_uuid()::text), 1, 12),
      p.id, current_date + 30, current_date + 39, 8, 'PLANNING'
    FROM public.packages p
    WHERE p.slug = v_package_slug
    RETURNING id INTO v_private_test_group_id;

    BEGIN
      PERFORM public.assign_booking_to_group_atomic(
        v_private_test_group_id, v_private_booking_uuid, v_group_manager_id
      );
    EXCEPTION WHEN OTHERS THEN
      GET STACKED DIAGNOSTICS v_message = MESSAGE_TEXT;
      IF v_message NOT LIKE '%Private journeys cannot be assigned to shared groups%' THEN
        RAISE;
      END IF;
      v_private_assignment_rejected := true;
    END;

    IF NOT v_private_assignment_rejected THEN
      RAISE EXCEPTION 'QA failed: a private booking was assigned to a shared group.';
    END IF;
  END IF;

  -- 9 guests is accepted for any active public package.
  v_phone := '+1999' || substr(md5(gen_random_uuid()::text), 1, 10);
  PERFORM *
  FROM public.create_journey_request(
    'QA Nine Guests', v_phone, NULL, 'QA', 'Test City', 'en',
    v_package_slug, 9, current_date + 31, current_date + 31,
    current_date + 40, 'QA nine-guest period', 'Automated rollback QA',
    'PUBLIC', NULL, NULL, gen_random_uuid()
  );

  -- 10 guests must be rejected by the request contract.
  v_phone := '+1999' || substr(md5(gen_random_uuid()::text), 1, 10);
  BEGIN
    PERFORM *
    FROM public.create_journey_request(
      'QA Ten Guests', v_phone, NULL, 'QA', 'Test City', 'en',
      v_package_slug, 10, current_date + 32, current_date + 32,
      current_date + 41, 'QA ten-guest period', 'Automated rollback QA',
      'PUBLIC', NULL, NULL, gen_random_uuid()
    );
  EXCEPTION WHEN OTHERS THEN
    GET STACKED DIAGNOSTICS v_message = MESSAGE_TEXT;
    IF v_message NOT LIKE '%between 1 and 9%'
      AND v_message NOT LIKE '%Guest count exceeds%' THEN
      RAISE;
    END IF;
    v_rejected := true;
  END;

  IF NOT v_rejected THEN
    RAISE EXCEPTION 'QA failed: a 10-guest request was accepted.';
  END IF;

  -- Multiple independent 9-guest requests may use the same published departure,
  -- even when its operational capacity is lower. Grouping remains a later workflow.
  v_phone := '+1999' || substr(md5(gen_random_uuid()::text), 1, 10);
  SELECT * INTO v_departure_request
  FROM public.create_journey_request(
    'QA Departure Guest A', v_phone, NULL, 'QA', 'Test City', 'en',
    v_package_slug, 9, NULL, NULL, NULL, NULL, 'Repeated departure QA',
    'PUBLIC', NULL, v_departure_id, gen_random_uuid()
  );

  v_phone := '+1999' || substr(md5(gen_random_uuid()::text), 1, 10);
  PERFORM *
  FROM public.create_journey_request(
    'QA Departure Guest B', v_phone, NULL, 'QA', 'Test City', 'en',
    v_package_slug, 9, NULL, NULL, NULL, NULL, 'Repeated departure QA',
    'PUBLIC', NULL, v_departure_id, gen_random_uuid()
  );

  IF v_departure_request.reference IS NULL THEN
    RAISE EXCEPTION 'QA failed: the first request for the published departure was not created.';
  END IF;

  -- Ramadan has its own consent-aware idempotent RPC. Exercise it separately
  -- when a future published Ramadan departure exists in the test database.
  SELECT d.id INTO v_ramadan_departure_id
  FROM public.packages p
  JOIN public.departures d ON d.package_id = p.id
  WHERE p.slug = 'ramadan-umrah'
    AND p.active = true
    AND d.seasonal_key = 'ramadan-1448'
    AND d.status = 'OPEN'
    AND d.request_enabled = true
    AND d.departure_date >= (now() AT TIME ZONE 'Asia/Riyadh')::date
  ORDER BY d.departure_date
  LIMIT 1;

  IF v_ramadan_departure_id IS NOT NULL THEN
    v_phone := '+1999' || substr(md5(gen_random_uuid()::text), 1, 10);
    SELECT * INTO v_ramadan_first
    FROM public.create_ramadan_journey_request(
      'QA Ramadan Guest', v_phone, NULL, 'QA', 'Test City', 'en',
      9, NULL, NULL, NULL, NULL, 'Ramadan consent QA', NULL,
      v_ramadan_departure_id, v_ramadan_key, 'SHARED', 'WHATSAPP', true
    );

    SELECT * INTO v_ramadan_replay
    FROM public.create_ramadan_journey_request(
      'QA Ramadan Guest', v_phone, NULL, 'QA', 'Test City', 'en',
      9, NULL, NULL, NULL, NULL, 'Ramadan consent QA', NULL,
      v_ramadan_departure_id, v_ramadan_key, 'SHARED', 'WHATSAPP', true
    );

    IF v_ramadan_first.reference IS NULL
      OR v_ramadan_replay.idempotency_replayed IS NOT TRUE
      OR v_ramadan_replay.reference <> v_ramadan_first.reference
      OR v_ramadan_replay.booking_id <> v_ramadan_first.booking_id THEN
      RAISE EXCEPTION 'QA failed: Ramadan idempotency replay did not return the original request.';
    END IF;

    v_phone := '+1999' || substr(md5(gen_random_uuid()::text), 1, 10);
    BEGIN
      PERFORM *
      FROM public.create_ramadan_journey_request(
        'QA Ramadan Ten Guests', v_phone, NULL, 'QA', 'Test City', 'en',
        10, NULL, NULL, NULL, NULL, 'Ramadan guest limit QA', NULL,
        v_ramadan_departure_id, gen_random_uuid(), 'SHARED', 'WHATSAPP', true
      );
    EXCEPTION WHEN OTHERS THEN
      GET STACKED DIAGNOSTICS v_message = MESSAGE_TEXT;
      IF v_message NOT LIKE '%between 1 and 9%'
        AND v_message NOT LIKE '%Guest count exceeds%' THEN
        RAISE;
      END IF;
      v_ramadan_ten_rejected := true;
    END;

    IF NOT v_ramadan_ten_rejected THEN
      RAISE EXCEPTION 'QA failed: a 10-guest Ramadan request was accepted.';
    END IF;

    v_phone := '+1999' || substr(md5(gen_random_uuid()::text), 1, 10);
    BEGIN
      PERFORM *
      FROM public.create_ramadan_journey_request(
        'QA Ramadan No Consent', v_phone, NULL, 'QA', 'Test City', 'en',
        1, NULL, NULL, NULL, NULL, 'Ramadan consent QA', NULL,
        v_ramadan_departure_id, gen_random_uuid(), 'SHARED', 'WHATSAPP', false
      );
    EXCEPTION WHEN OTHERS THEN
      GET STACKED DIAGNOSTICS v_message = MESSAGE_TEXT;
      IF v_message NOT LIKE '%contact consent is required%' THEN
        RAISE;
      END IF;
      v_consent_rejected := true;
    END;

    IF NOT v_consent_rejected THEN
      RAISE EXCEPTION 'QA failed: Ramadan request without contact consent was accepted.';
    END IF;
  END IF;
END;
$qa$;

ROLLBACK;
