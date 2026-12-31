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
BEGIN
  SELECT slug INTO v_package_slug
  FROM public.packages
  WHERE active = true
  ORDER BY slug
  LIMIT 1;

  IF v_package_slug IS NULL THEN
    RAISE EXCEPTION 'QA precondition failed: no active package exists.';
  END IF;

  -- 1 guest is accepted, and idempotency replay returns the original request.
  v_phone := '+1999' || substr(md5(gen_random_uuid()::text), 1, 10);
  SELECT * INTO v_first
  FROM public.create_journey_request(
    'QA One Guest', v_phone, NULL, 'QA', 'Test City', 'en',
    v_package_slug, 1, current_date + 30, current_date + 30,
    current_date + 39, 'QA test period', 'Automated rollback QA',
    'PUBLIC', NULL, NULL, v_key
  );

  SELECT * INTO v_replay
  FROM public.create_journey_request(
    'QA One Guest', v_phone, NULL, 'QA', 'Test City', 'en',
    v_package_slug, 1, current_date + 30, current_date + 30,
    current_date + 39, 'QA test period', 'Automated rollback QA',
    'PUBLIC', NULL, NULL, v_key
  );

  IF v_first.reference IS NULL
    OR v_replay.idempotency_replayed IS NOT TRUE
    OR v_replay.reference <> v_first.reference
    OR v_replay.booking_id <> v_first.booking_id THEN
    RAISE EXCEPTION 'QA failed: idempotency replay did not return the original request.';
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
  SELECT d.id INTO v_departure_id
  FROM public.departures d
  JOIN public.packages p ON p.id = d.package_id
  WHERE p.slug = v_package_slug
    AND p.active = true
    AND d.status = 'OPEN'
    AND d.request_enabled = true
    AND d.departure_date >= (now() AT TIME ZONE 'Asia/Riyadh')::date
  ORDER BY d.departure_date
  LIMIT 1;

  IF v_departure_id IS NULL THEN
    RAISE EXCEPTION 'QA precondition failed: no future open/request-enabled departure for the selected active package.';
  END IF;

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
END;
$qa$;

ROLLBACK;
