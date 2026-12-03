-- DB の認可境界と登録結果の遷移を、外部サービスの応答に依存せず検査する。
begin;

create function pg_temp.require_calendar_contract(p_label text, p_value boolean)
returns void language plpgsql as $$
begin
  if p_value is distinct from true then raise exception 'calendar connection contract failed: %', p_label; end if;
end
$$;

select set_config('kaq.test.user_a', :'user_a', true);
select set_config('kaq.test.user_b', :'user_b', true);

do $contract$
declare
  v_table text;
  v_function regprocedure;
  v_user_a uuid := current_setting('kaq.test.user_a')::uuid;
  v_user_b uuid := current_setting('kaq.test.user_b')::uuid;
  v_session_a uuid;
  v_session_b uuid;
  v_authorization uuid;
  v_expired_authorization uuid;
  v_consumed_authorization uuid;
  v_consumed_locale text;
  v_requested_locale text;
  v_locale_ordinal integer := 0;
  v_state_hash text;
  v_connection_a uuid;
  v_connection_b uuid;
  v_delivery uuid;
  v_read_connection uuid;
  v_read_provider text;
  v_read_subject_hash text;
  v_read_token text;
  v_read_credential_revision bigint;
  v_read_revision bigint;
  v_link_connection uuid;
  v_link_status text;
  v_link_revision bigint;
  v_plan_activity_id text;
  v_plan_kind text;
  v_plan_date date;
  v_plan_minutes integer;
  v_reserved_delivery uuid;
  v_claim_revision bigint;
  v_claim_retry_not_before timestamptz;
  v_retry_revision bigint;
  v_retry_not_before timestamptz;
  v_reserved_retry_not_before timestamptz;
  v_rebind_reserved_delivery uuid;
  v_rebind_reserved_at timestamptz;
  v_rebind_reserved_returned_revision bigint;
  v_rebind_retry_returned_revision bigint;
  v_rebind_retry_returned_not_before timestamptz;
  v_unknown_delivery uuid;
  v_unknown_claim_revision bigint;
  v_unknown_revision bigint;
  v_returned_delivery uuid;
  v_returned_state text;
  v_returned_request_key text;
  v_resolved_revision bigint;
  v_stale_delivery uuid;
  v_stale_claim_revision bigint;
  v_stale_returned_revision bigint;
  v_stale_returned_state text;
  v_stale_lease_expires_at timestamptz;
  v_active_delivery uuid;
  v_active_claim_revision bigint;
  v_active_returned_revision bigint;
  v_active_returned_state text;
  v_active_lease_expires_at timestamptz;
  v_rotated_credential_revision bigint;
  v_active_final_revision bigint;
  v_same_subject_authorization uuid;
  v_same_subject_consumed uuid;
  v_same_subject_connection uuid;
  v_changed_unknown_delivery uuid;
  v_changed_unknown_claim_revision bigint;
  v_changed_unknown_revision bigint;
  v_changed_subject_authorization uuid;
  v_changed_subject_consumed uuid;
  v_changed_subject_connection uuid;
  v_reconnected_existing_delivery uuid;
  v_reconnected_unknown_delivery uuid;
  v_disconnect_delivery uuid;
  v_disconnect_claim_revision bigint;
  v_failed boolean := false;
begin
  foreach v_table in array array[
    'calendar_connections', 'calendar_authorization_states', 'calendar_delivery_reservations'
  ] loop
    perform pg_temp.require_calendar_contract(v_table || ' is private',
      to_regclass('kaq_private.' || v_table) is not null);
    perform pg_temp.require_calendar_contract(v_table || ' has RLS', (
      select relrowsecurity from pg_class where oid = to_regclass('kaq_private.' || v_table)
    ));
    perform pg_temp.require_calendar_contract(v_table || ' denies anonymous table access',
      not has_table_privilege('anon', 'kaq_private.' || v_table, 'select,insert,update,delete'));
    perform pg_temp.require_calendar_contract(v_table || ' denies browser table access',
      not has_table_privilege('authenticated', 'kaq_private.' || v_table, 'select,insert,update,delete'));
  end loop;

  foreach v_function in array array[
    'public.calendar_begin_authorization(uuid,text,text,uuid,text,text,text,timestamp with time zone)'::regprocedure,
    'public.calendar_consume_authorization(text,text,uuid,uuid)'::regprocedure,
    'public.calendar_fail_authorization(uuid,uuid,uuid,text)'::regprocedure,
    'public.calendar_complete_authorization(uuid,uuid,uuid,text,text)'::regprocedure,
    'public.calendar_disconnect(uuid,uuid,uuid,bigint)'::regprocedure,
    'public.calendar_forget_connection(uuid,uuid,uuid,bigint)'::regprocedure,
    'public.calendar_rotate_refresh_token(uuid,uuid,uuid,bigint,text)'::regprocedure,
    'public.calendar_read_connection(uuid,uuid,text)'::regprocedure,
    'public.calendar_read_link(uuid,uuid,text)'::regprocedure,
    'public.calendar_read_plan_items(uuid,uuid,text,bigint)'::regprocedure,
    'public.calendar_reserve_delivery(uuid,uuid,uuid,bigint,text,text,text,bigint,text,text)'::regprocedure,
    'public.calendar_claim_delivery(uuid,uuid,uuid,bigint)'::regprocedure,
    'public.calendar_record_delivery_result(uuid,uuid,uuid,bigint,text,text,text,integer)'::regprocedure,
    'public.calendar_resolve_unknown_delivery(uuid,uuid,uuid,bigint,bigint,text,text)'::regprocedure
  ] loop
    perform pg_temp.require_calendar_contract(v_function::text || ' denies anonymous execution',
      not has_function_privilege('anon', v_function, 'execute'));
    perform pg_temp.require_calendar_contract(v_function::text || ' denies browser execution',
      not has_function_privilege('authenticated', v_function, 'execute'));
    perform pg_temp.require_calendar_contract(v_function::text || ' grants only server execution',
      has_function_privilege('service_role', v_function, 'execute'));
  end loop;
  perform pg_temp.require_calendar_contract('authorization expiry procedure denies anonymous execution',
    not has_function_privilege('anon', 'public.calendar_expire_authorizations(integer)'::regprocedure, 'execute'));
  perform pg_temp.require_calendar_contract('authorization expiry procedure denies browser execution',
    not has_function_privilege('authenticated', 'public.calendar_expire_authorizations(integer)'::regprocedure, 'execute'));
  perform pg_temp.require_calendar_contract('authorization expiry procedure grants server execution',
    has_function_privilege('service_role', 'public.calendar_expire_authorizations(integer)'::regprocedure, 'execute'));

  perform pg_temp.require_calendar_contract('only sealed refresh-token column exists', not exists (
    select 1 from information_schema.columns
    where table_schema = 'kaq_private' and table_name = 'calendar_connections'
      and column_name in ('access_token', 'authorization_code', 'refresh_token')
  ));
  perform pg_temp.require_calendar_contract('authorization state keeps no plaintext PKCE or nonce column', not exists (
    select 1 from information_schema.columns
    where table_schema = 'kaq_private' and table_name = 'calendar_authorization_states'
      and column_name in ('pkce_verifier', 'nonce')
  ));
  perform pg_temp.require_calendar_contract('authorization state binds an auth session', exists (
    select 1 from pg_constraint where conrelid = 'kaq_private.calendar_authorization_states'::regclass
      and contype = 'f' and confrelid = 'auth.sessions'::regclass
  ));
  perform pg_temp.require_calendar_contract('authorization state has single-use hash index', exists (
    select 1 from pg_indexes where schemaname = 'kaq_private'
      and indexname = 'calendar_authorization_state_hash_idx'
      and indexdef like '%provider, state_hash%'
  ));
  perform pg_temp.require_calendar_contract('one authorization can be active for each user and provider', exists (
    select 1 from pg_indexes where schemaname = 'kaq_private'
      and indexname = 'calendar_authorization_one_active_idx'
      and indexdef like '%user_id, provider%'
  ));
  perform pg_temp.require_calendar_contract('all calendar records cascade from the auth user', (
    select count(*) = 2 from pg_constraint constraint_row
    join pg_attribute attribute on attribute.attrelid = constraint_row.conrelid
      and attribute.attnum = any(constraint_row.conkey)
    where constraint_row.contype = 'f' and constraint_row.confdeltype = 'c'
      and constraint_row.confrelid = 'auth.users'::regclass
      and attribute.attname = 'user_id'
      and constraint_row.conrelid in (
        'kaq_private.calendar_connections'::regclass,
        'kaq_private.calendar_authorization_states'::regclass
      )
  ) and exists (
    select 1 from pg_constraint
    where conrelid = 'kaq_private.calendar_delivery_reservations'::regclass
      and contype = 'f' and confdeltype = 'c'
      and confrelid = 'kaq_private.calendar_connections'::regclass
  ));

  select id into v_session_a from auth.sessions where user_id = v_user_a order by created_at desc limit 1;
  select id into v_session_b from auth.sessions where user_id = v_user_b order by created_at desc limit 1;
  perform pg_temp.require_calendar_contract('test user has an auth session', v_session_a is not null);
  perform pg_temp.require_calendar_contract('second test user has an auth session', v_session_b is not null);
  insert into public.learning_plans(
    user_id, certification_id, status, start_on, deadline, weekly_minutes, free_weekdays, days_off, payload_hash
  ) values (
    v_user_a, 'clf-c02', 'active', date '2027-01-01', null, 240,
    array[0, 1, 2]::smallint[], array[]::date[], decode(repeat('a', 64), 'hex')
  );
  insert into public.learning_plan_items(
    user_id, certification_id, position, activity_id, kind, planned_on, minutes
  ) values (v_user_a, 'clf-c02', 0, 'lesson-1', 'lesson', date '2027-01-01', 30);
  select activity_id, kind, planned_on, minutes
    into v_plan_activity_id, v_plan_kind, v_plan_date, v_plan_minutes
    from public.calendar_read_plan_items(v_user_a, v_session_a, 'clf-c02', 0);
  perform pg_temp.require_calendar_contract('active calendar plan read returns ordered persisted item',
    v_plan_activity_id = 'lesson-1' and v_plan_kind = 'lesson'
      and v_plan_date = date '2027-01-01' and v_plan_minutes = 30);
  perform pg_temp.require_calendar_contract('calendar plan read returns no row for stale revision', not exists (
    select 1 from public.calendar_read_plan_items(v_user_a, v_session_a, 'clf-c02', 1)
  ));
  foreach v_requested_locale in array array['en', 'ja', 'zh-CN', 'zh-TW', 'ko', 'pt', 'fr', 'de', 'es', 'it'] loop
    v_locale_ordinal := v_locale_ordinal + 1;
    v_state_hash := lpad(v_locale_ordinal::text, 43, 'a');
    v_authorization := public.calendar_begin_authorization(
      v_user_a, 'google', v_requested_locale, v_session_a, v_state_hash,
      'v1.abcdefghijklmnop.' || repeat('v', 22),
      'v1.abcdefghijklmnop.' || repeat('w', 22), clock_timestamp() + interval '5 minutes'
    );
    select authorization_id, locale into v_consumed_authorization, v_consumed_locale
      from public.calendar_consume_authorization('google', v_state_hash, v_user_a, v_session_a);
    perform pg_temp.require_calendar_contract('authorization consume returns the accepted locale',
      v_consumed_authorization = v_authorization and v_consumed_locale = v_requested_locale);
    begin
      perform public.calendar_consume_authorization('google', v_state_hash, v_user_a, v_session_a);
    exception when insufficient_privilege then v_failed := true;
    end;
    perform pg_temp.require_calendar_contract('authorization state can be consumed only once', v_failed);
    v_failed := false;
    perform public.calendar_fail_authorization(v_authorization, v_user_a, v_session_a, 'consent_denied');
    perform pg_temp.require_calendar_contract('terminal authorization failure clears the active state', exists (
      select 1 from kaq_private.calendar_authorization_states
      where id = v_authorization and state = 'failed' and state_hash is null
        and pkce_verifier_sealed is null and nonce_sealed is null and failure_code = 'consent_denied'
    ));
  end loop;
  begin
    perform public.calendar_begin_authorization(
      v_user_a, 'google', 'unknown', v_session_a, repeat('z', 43),
      'v1.abcdefghijklmnop.' || repeat('v', 22),
      'v1.abcdefghijklmnop.' || repeat('w', 22), clock_timestamp() + interval '5 minutes'
    );
  exception when invalid_parameter_value then v_failed := true;
  end;
  perform pg_temp.require_calendar_contract('unknown authorization locale is rejected', v_failed);
  v_failed := false;
  insert into kaq_private.calendar_authorization_states(
    user_id, provider, locale, initiating_session_id, connection_revision_at_start,
    state_hash, pkce_verifier_sealed, nonce_sealed, issued_at, expires_at
  ) values (
    v_user_a, 'outlook', 'ja', v_session_a, 0, repeat('e', 43),
    'v1.abcdefghijklmnop.' || repeat('v', 22),
    'v1.abcdefghijklmnop.' || repeat('w', 22),
    clock_timestamp() - interval '2 minutes', clock_timestamp() - interval '1 minute'
  ) returning id into v_expired_authorization;
  call public.calendar_expire_authorizations(1);
  perform pg_temp.require_calendar_contract('bounded expiry procedure clears abandoned sealed OAuth material', exists (
    select 1 from kaq_private.calendar_authorization_states
    where id = v_expired_authorization and state = 'expired' and state_hash is null
      and pkce_verifier_sealed is null and nonce_sealed is null
  ));
  insert into kaq_private.calendar_connections(user_id, provider, external_subject_hash, refresh_token_sealed)
    values (v_user_a, 'google', repeat('a', 43), 'v1.abcdefghijklmnop.' || repeat('b', 22))
    returning id into v_connection_a;
  select connection_id, provider, external_subject_hash, refresh_token_sealed, credential_revision, revision
    into v_read_connection, v_read_provider, v_read_subject_hash, v_read_token, v_read_credential_revision, v_read_revision
    from public.calendar_read_connection(v_user_a, v_session_a, 'google');
  perform pg_temp.require_calendar_contract('active calendar read returns the current user connection',
    v_read_connection = v_connection_a and v_read_provider = 'google' and v_read_subject_hash = repeat('a', 43)
      and v_read_token = 'v1.abcdefghijklmnop.' || repeat('b', 22)
      and v_read_credential_revision = 1 and v_read_revision = 0);
  perform pg_temp.require_calendar_contract('active calendar read returns no row for another provider', not exists (
    select 1 from public.calendar_read_connection(v_user_a, v_session_a, 'outlook')
  ));
  select connection_id, status, revision into v_link_connection, v_link_status, v_link_revision
    from public.calendar_read_link(v_user_a, v_session_a, 'google');
  perform pg_temp.require_calendar_contract('calendar link read returns active owner link without credentials',
    v_link_connection = v_connection_a and v_link_status = 'active' and v_link_revision = 0);
  begin
    perform public.calendar_read_connection(v_user_a, gen_random_uuid(), 'google');
  exception when insufficient_privilege then v_failed := true;
  end;
  perform pg_temp.require_calendar_contract('active calendar read rejects another session', v_failed);
  v_failed := false;
  select delivery_id into v_reserved_delivery from public.calendar_reserve_delivery(
    v_user_a, v_session_a, v_connection_a, 0, 'calendar-a', 'clf-c02', 'lesson-1', 0,
    repeat('r', 43), 'google-event-reserved-lesson-1'
  );
  perform pg_temp.require_calendar_contract('calendar reserve accepts only the persisted plan activity',
    v_reserved_delivery is not null);
  select delivery_revision, retry_not_before into v_claim_revision, v_claim_retry_not_before
    from public.calendar_claim_delivery(v_user_a, v_session_a, v_reserved_delivery, 0);
  perform pg_temp.require_calendar_contract('claim returns retry-not-before field for a due reservation',
    v_claim_retry_not_before is null);
  v_retry_revision := public.calendar_record_delivery_result(
    v_user_a, v_session_a, v_reserved_delivery, v_claim_revision, 'retryable', null, 'throttled', 90000
  );
  select retry_not_before into v_retry_not_before from kaq_private.calendar_delivery_reservations
    where id = v_reserved_delivery;
  perform pg_temp.require_calendar_contract('retryable delivery persists sanitized retry-after',
    v_retry_not_before is not null and v_retry_not_before > clock_timestamp() + interval '24 hours');
  select retry_not_before into v_reserved_retry_not_before from public.calendar_reserve_delivery(
    v_user_a, v_session_a, v_connection_a, 0, 'calendar-a', 'clf-c02', 'lesson-1', 0,
    repeat('r', 43), 'google-event-reserved-lesson-1'
  );
  perform pg_temp.require_calendar_contract('reserve returns the persisted retry-not-before',
    v_reserved_retry_not_before = v_retry_not_before);
  begin
    perform public.calendar_claim_delivery(v_user_a, v_session_a, v_reserved_delivery, v_retry_revision);
  exception when sqlstate 'PT429' then v_failed := true;
  end;
  perform pg_temp.require_calendar_contract('retryable delivery cannot be claimed before retry-after', v_failed);
  v_failed := false;
  select delivery_id into v_rebind_reserved_delivery from public.calendar_reserve_delivery(
    v_user_a, v_session_a, v_connection_a, 0, 'calendar-a', 'clf-c02', 'lesson-1', 0,
    repeat('b', 43), 'google-event-rebind-reserved-lesson-1'
  );
  select reserved_at into v_rebind_reserved_at from kaq_private.calendar_delivery_reservations
    where id = v_rebind_reserved_delivery;

  select delivery_id into v_unknown_delivery from public.calendar_reserve_delivery(
    v_user_a, v_session_a, v_connection_a, 0, 'calendar-a', 'clf-c02', 'lesson-1', 0,
    repeat('u', 43), 'google-event-unknown-lesson-1'
  );
  select delivery_revision into v_unknown_claim_revision
    from public.calendar_claim_delivery(v_user_a, v_session_a, v_unknown_delivery, 0);
  v_unknown_revision := public.calendar_record_delivery_result(
    v_user_a, v_session_a, v_unknown_delivery, v_unknown_claim_revision, 'unknown', null, 'response_lost', null
  );
  update public.learning_plans set revision = 1 where user_id = v_user_a and certification_id = 'clf-c02';
  select delivery_revision, retry_not_before
    into v_rebind_retry_returned_revision, v_rebind_retry_returned_not_before
    from public.calendar_reserve_delivery(
      v_user_a, v_session_a, v_connection_a, 0, 'calendar-a', 'clf-c02', 'lesson-1', 1,
      repeat('r', 43), 'google-event-reserved-lesson-1'
    );
  perform pg_temp.require_calendar_contract('retryable no-event delivery rebinds to the active plan without losing retry-after',
    v_rebind_retry_returned_revision = v_retry_revision + 1 and v_rebind_retry_returned_not_before = v_retry_not_before
      and exists (
        select 1 from kaq_private.calendar_delivery_reservations
        where id = v_reserved_delivery and state = 'retryable' and learning_plan_revision = 1
          and provider_request_key = 'google-event-reserved-lesson-1'
          and external_calendar_id = 'calendar-a' and source_key_hash = repeat('r', 43)
          and retry_not_before = v_retry_not_before and completed_at is null
      ));
  select delivery_revision into v_rebind_reserved_returned_revision
    from public.calendar_reserve_delivery(
      v_user_a, v_session_a, v_connection_a, 0, 'calendar-a', 'clf-c02', 'lesson-1', 1,
      repeat('b', 43), 'google-event-rebind-reserved-lesson-1'
    );
  perform pg_temp.require_calendar_contract('reserved no-event delivery rebinds and preserves its reservation timestamp',
    v_rebind_reserved_returned_revision = 1 and exists (
      select 1 from kaq_private.calendar_delivery_reservations
      where id = v_rebind_reserved_delivery and state = 'reserved' and learning_plan_revision = 1
        and provider_request_key = 'google-event-rebind-reserved-lesson-1'
        and external_calendar_id = 'calendar-a' and source_key_hash = repeat('b', 43)
        and retry_not_before is null and reserved_at = v_rebind_reserved_at and completed_at is null
    ));
  select delivery_id, delivery_state, provider_request_key
    into v_returned_delivery, v_returned_state, v_returned_request_key
    from public.calendar_reserve_delivery(
      v_user_a, v_session_a, v_connection_a, 0, 'calendar-a', 'clf-c02', 'lesson-1', 1,
      repeat('u', 43), 'google-event-unknown-lesson-1'
    );
  perform pg_temp.require_calendar_contract('resaving an immutable activity returns the persisted unknown delivery',
    v_returned_delivery = v_unknown_delivery and v_returned_state = 'unknown'
      and v_returned_request_key = 'google-event-unknown-lesson-1'
      and (select learning_plan_revision = 0 from kaq_private.calendar_delivery_reservations where id = v_unknown_delivery));
  select delivery_id into v_stale_delivery from public.calendar_reserve_delivery(
    v_user_a, v_session_a, v_connection_a, 0, 'calendar-a', 'clf-c02', 'lesson-1', 1,
    repeat('l', 43), 'google-event-stale-submitting-lesson-1'
  );
  select delivery_revision into v_stale_claim_revision
    from public.calendar_claim_delivery(v_user_a, v_session_a, v_stale_delivery, 0);
  update kaq_private.calendar_delivery_reservations
    set updated_at = clock_timestamp() - interval '61 seconds'
    where id = v_stale_delivery;
  select delivery_state, delivery_revision, submission_lease_expires_at
    into v_stale_returned_state, v_stale_returned_revision, v_stale_lease_expires_at
    from public.calendar_reserve_delivery(
      v_user_a, v_session_a, v_connection_a, 0, 'calendar-a', 'clf-c02', 'lesson-1', 1,
      repeat('l', 43), 'google-event-stale-submitting-lesson-1'
    );
  perform pg_temp.require_calendar_contract('expired submitting lease becomes one persisted unknown delivery without a resend',
    v_stale_returned_state = 'unknown' and v_stale_returned_revision = v_stale_claim_revision + 1
      and v_stale_lease_expires_at is null and (select count(*) = 1
        from kaq_private.calendar_delivery_reservations
        where connection_id = v_connection_a and source_key_hash = repeat('l', 43)
          and provider_request_key = 'google-event-stale-submitting-lesson-1'
          and last_error_code = 'submission_lease_expired'));

  select delivery_id into v_active_delivery from public.calendar_reserve_delivery(
    v_user_a, v_session_a, v_connection_a, 0, 'calendar-a', 'clf-c02', 'lesson-1', 1,
    repeat('m', 43), 'google-event-active-submitting-lesson-1'
  );
  select delivery_revision into v_active_claim_revision
    from public.calendar_claim_delivery(v_user_a, v_session_a, v_active_delivery, 0);
  select delivery_state, delivery_revision, submission_lease_expires_at
    into v_active_returned_state, v_active_returned_revision, v_active_lease_expires_at
    from public.calendar_reserve_delivery(
      v_user_a, v_session_a, v_connection_a, 0, 'calendar-a', 'clf-c02', 'lesson-1', 1,
      repeat('m', 43), 'google-event-active-submitting-lesson-1'
    );
  perform pg_temp.require_calendar_contract('active submitting lease remains untouched and reports its expiry',
    v_active_returned_state = 'submitting' and v_active_returned_revision = v_active_claim_revision
      and v_active_lease_expires_at > clock_timestamp());

  v_rotated_credential_revision := public.calendar_rotate_refresh_token(
    v_user_a, v_session_a, v_connection_a, 1, 'v1.abcdefghijklmnop.' || repeat('z', 22)
  );
  v_active_final_revision := public.calendar_record_delivery_result(
    v_user_a, v_session_a, v_active_delivery, v_active_claim_revision,
    'retryable', null, 'provider_429', 429
  );
  perform pg_temp.require_calendar_contract('refresh rotation permits exact in-flight retryable finalization',
    v_rotated_credential_revision = 2 and v_active_final_revision = v_active_claim_revision + 1
      and exists (
        select 1 from kaq_private.calendar_delivery_reservations
        where id = v_active_delivery and state = 'retryable' and credential_revision = 1
          and last_error_code = 'provider_429' and retry_not_before is not null
      ));

  select connection_id, status, revision into v_link_connection, v_link_status, v_link_revision
    from public.calendar_read_link(v_user_a, v_session_a, 'google');
  perform pg_temp.require_calendar_contract('ordinary credential rotation preserves the connection revision',
    v_link_connection = v_connection_a and v_link_status = 'active' and v_link_revision = 0);
  v_same_subject_authorization := public.calendar_begin_authorization(
    v_user_a, 'google', 'ja', v_session_a, repeat('g', 43),
    'v1.abcdefghijklmnop.' || repeat('r', 22),
    'v1.abcdefghijklmnop.' || repeat('s', 22), clock_timestamp() + interval '5 minutes'
  );
  select authorization_id into v_same_subject_consumed from public.calendar_consume_authorization(
    'google', repeat('g', 43), v_user_a, v_session_a
  );
  v_same_subject_connection := public.calendar_complete_authorization(
    v_same_subject_consumed, v_user_a, v_session_a, repeat('a', 43),
    'v1.abcdefghijklmnop.' || repeat('t', 22)
  );
  v_resolved_revision := public.calendar_resolve_unknown_delivery(
    v_user_a, v_session_a, v_unknown_delivery, v_unknown_revision, 1,
    'google-event-unknown-lesson-1', 'google-event-found-1'
  );
  perform pg_temp.require_calendar_contract('same-subject reauthorization resolves the persisted unknown delivery',
    v_same_subject_connection = v_connection_a and v_resolved_revision = v_unknown_revision + 1 and exists (
      select 1 from kaq_private.calendar_delivery_reservations
      where id = v_unknown_delivery and state = 'existing' and provider_event_id = 'google-event-found-1'
    ));

  select delivery_id into v_changed_unknown_delivery from public.calendar_reserve_delivery(
    v_user_a, v_session_a, v_connection_a, 1, 'calendar-a', 'clf-c02', 'lesson-1', 1,
    repeat('o', 43), 'google-event-changed-subject-lesson-1'
  );
  select delivery_revision into v_changed_unknown_claim_revision
    from public.calendar_claim_delivery(v_user_a, v_session_a, v_changed_unknown_delivery, 0);
  v_changed_unknown_revision := public.calendar_record_delivery_result(
    v_user_a, v_session_a, v_changed_unknown_delivery, v_changed_unknown_claim_revision,
    'unknown', null, 'response_lost', null
  );

  select delivery_id into v_disconnect_delivery from public.calendar_reserve_delivery(
    v_user_a, v_session_a, v_connection_a, 1, 'calendar-a', 'clf-c02', 'lesson-1', 1,
    repeat('n', 43), 'google-event-disconnect-submitting-lesson-1'
  );
  select delivery_revision into v_disconnect_claim_revision
    from public.calendar_claim_delivery(v_user_a, v_session_a, v_disconnect_delivery, 0);
  perform public.calendar_disconnect(v_user_a, v_session_a, v_connection_a, 1);
  perform pg_temp.require_calendar_contract('disconnect changes in-flight submission to unknown without changing its stable key', exists (
    select 1 from kaq_private.calendar_delivery_reservations
    where id = v_disconnect_delivery and state = 'unknown'
      and delivery_revision = v_disconnect_claim_revision + 1
      and provider_request_key = 'google-event-disconnect-submitting-lesson-1'
  ));
  begin
    perform public.calendar_record_delivery_result(
      v_user_a, v_session_a, v_disconnect_delivery, v_disconnect_claim_revision,
      'created', 'google-event-after-disconnect-1', null, null
    );
  exception when sqlstate 'PT412' then v_failed := true;
  end;
  perform pg_temp.require_calendar_contract('disconnect rejects delayed delivery completion', v_failed);
  v_failed := false;
  begin
    perform public.calendar_resolve_unknown_delivery(
      v_user_a, v_session_a, v_stale_delivery, v_stale_returned_revision, 1,
      'google-event-stale-submitting-lesson-1', 'google-event-stale-found-1'
    );
  exception when sqlstate 'PT412' then v_failed := true;
  end;
  perform pg_temp.require_calendar_contract('disconnect rejects unknown recovery from the previous connection revision', v_failed);
  v_failed := false;
  begin
    perform public.calendar_resolve_unknown_delivery(
      v_user_a, v_session_a, v_stale_delivery, v_stale_returned_revision, 2,
      'google-event-stale-submitting-lesson-1', 'google-event-stale-found-1'
    );
  exception when sqlstate 'PT409' then v_failed := true;
  end;
  perform pg_temp.require_calendar_contract('disconnected connection blocks current-generation unknown resolution', v_failed);
  v_failed := false;
  select connection_id, status, revision into v_link_connection, v_link_status, v_link_revision
    from public.calendar_read_link(v_user_a, v_session_a, 'google');
  perform pg_temp.require_calendar_contract('calendar link read exposes the disconnected owner link without credentials',
    v_link_connection = v_connection_a and v_link_status = 'disconnected' and v_link_revision = 2);
  update auth.sessions set not_after = clock_timestamp() - interval '1 second' where id = v_session_a;
  begin
    perform public.calendar_resolve_unknown_delivery(
      v_user_a, v_session_a, v_stale_delivery, v_stale_returned_revision, 2,
      'google-event-stale-submitting-lesson-1', 'google-event-stale-found-1'
    );
  exception when insufficient_privilege then v_failed := true;
  end;
  perform pg_temp.require_calendar_contract('expired session blocks read-only unknown resolution', v_failed);
  v_failed := false;
  update auth.sessions set not_after = null where id = v_session_a;
  v_changed_subject_authorization := public.calendar_begin_authorization(
    v_user_a, 'google', 'ja', v_session_a, repeat('i', 43),
    'v1.abcdefghijklmnop.' || repeat('u', 22),
    'v1.abcdefghijklmnop.' || repeat('v', 22), clock_timestamp() + interval '5 minutes'
  );
  select authorization_id into v_changed_subject_consumed from public.calendar_consume_authorization(
    'google', repeat('i', 43), v_user_a, v_session_a
  );
  v_changed_subject_connection := public.calendar_complete_authorization(
    v_changed_subject_consumed, v_user_a, v_session_a, repeat('d', 43),
    'v1.abcdefghijklmnop.' || repeat('w', 22)
  );
  begin
    perform public.calendar_reserve_delivery(
      v_user_a, v_session_a, v_connection_a, 2, 'calendar-a', 'clf-c02', 'lesson-1', 1,
      repeat('u', 43), 'google-event-unknown-lesson-1'
    );
  exception when sqlstate 'PT412' then v_failed := true;
  end;
  perform pg_temp.require_calendar_contract('stale connection revision cannot reserve a reconnected subject delivery', v_failed);
  v_failed := false;
  select delivery_id into v_reconnected_existing_delivery from public.calendar_reserve_delivery(
    v_user_a, v_session_a, v_connection_a, 3, 'calendar-a', 'clf-c02', 'lesson-1', 1,
    repeat('u', 43), 'google-event-unknown-lesson-1'
  );
  select delivery_id into v_reconnected_unknown_delivery from public.calendar_reserve_delivery(
    v_user_a, v_session_a, v_connection_a, 3, 'calendar-a', 'clf-c02', 'lesson-1', 1,
    repeat('o', 43), 'google-event-changed-subject-lesson-1'
  );
  select external_subject_hash into v_read_subject_hash
    from public.calendar_read_connection(v_user_a, v_session_a, 'google');
  perform pg_temp.require_calendar_contract('reconnected subject has separate reservations for prior created and unknown history',
    v_read_subject_hash = repeat('d', 43)
      and v_reconnected_existing_delivery <> v_unknown_delivery
      and v_reconnected_unknown_delivery <> v_changed_unknown_delivery
      and (select count(*) = 2 from kaq_private.calendar_delivery_reservations
        where connection_id = v_connection_a and source_key_hash = repeat('u', 43))
      and (select count(*) = 2 from kaq_private.calendar_delivery_reservations
        where connection_id = v_connection_a and source_key_hash = repeat('o', 43))
      and exists (
        select 1 from kaq_private.calendar_delivery_reservations
        where id = v_unknown_delivery and connection_subject_hash = repeat('a', 43) and state = 'existing'
      ) and exists (
        select 1 from kaq_private.calendar_delivery_reservations
        where id = v_changed_unknown_delivery and connection_subject_hash = repeat('a', 43) and state = 'unknown'
      ) and exists (
        select 1 from kaq_private.calendar_delivery_reservations
        where id in (v_reconnected_existing_delivery, v_reconnected_unknown_delivery)
          and connection_subject_hash = repeat('d', 43) and state = 'reserved'
      ));
  begin
    perform public.calendar_resolve_unknown_delivery(
      v_user_a, v_session_a, v_changed_unknown_delivery, v_changed_unknown_revision, 2,
      'google-event-changed-subject-lesson-1', 'google-event-changed-subject-found-1'
    );
  exception when sqlstate 'PT412' then v_failed := true;
  end;
  perform pg_temp.require_calendar_contract('different-subject reconnection rejects the previous connection revision', v_failed);
  v_failed := false;
  begin
    perform public.calendar_resolve_unknown_delivery(
      v_user_a, v_session_a, v_changed_unknown_delivery, v_changed_unknown_revision, 3,
      'google-event-changed-subject-lesson-1', 'google-event-changed-subject-found-1'
    );
  exception when sqlstate 'PT409' then v_failed := true;
  end;
  perform pg_temp.require_calendar_contract('different-subject reconnection rejects unknown recovery at the new revision',
    v_changed_subject_connection = v_connection_a and v_failed);
  v_failed := false;
  begin
    perform public.calendar_disconnect(v_user_a, v_session_a, v_connection_a, 2);
  exception when sqlstate 'PT412' then v_failed := true;
  end;
  perform pg_temp.require_calendar_contract('old connection revision cannot disconnect a different-subject reconnection', v_failed);
  v_failed := false;
  perform public.calendar_disconnect(v_user_a, v_session_a, v_connection_a, 3);
  insert into kaq_private.calendar_authorization_states(
    user_id, provider, locale, initiating_session_id, connection_revision_at_start,
    state_hash, pkce_verifier_sealed, nonce_sealed, expires_at
  ) values (
    v_user_a, 'outlook', 'ja', v_session_a, 0, repeat('s', 43),
    'v1.abcdefghijklmnop.' || repeat('p', 22),
    'v1.abcdefghijklmnop.' || repeat('n', 22), clock_timestamp() + interval '5 minutes'
  );
  insert into kaq_private.calendar_delivery_reservations(
    user_id, connection_id, external_calendar_id, certification_id, activity_id, learning_plan_revision,
    source_key_hash, provider_request_key, credential_revision, connection_subject_hash
  ) values (
    v_user_a, v_connection_a, 'calendar-a', 'clf-c02', 'lesson-1', 3,
    repeat('c', 43), 'google-event-lesson-1', 1, repeat('a', 43)
  ) returning id into v_delivery;
  update kaq_private.calendar_delivery_reservations set provider_event_id = 'event-1', state = 'created', completed_at = clock_timestamp()
    where id = v_delivery;
  begin
    update kaq_private.calendar_delivery_reservations set provider_event_id = 'event-2' where id = v_delivery;
  exception when sqlstate '23505' then v_failed := true;
  end;
  perform pg_temp.require_calendar_contract('provider event id cannot be overwritten', v_failed);

  insert into kaq_private.calendar_connections(user_id, provider, external_subject_hash, refresh_token_sealed)
    values (v_user_b, 'google', repeat('a', 43), 'v1.abcdefghijklmnop.' || repeat('d', 22))
    returning id into v_connection_b;
  perform pg_temp.require_calendar_contract('external identity may be separately consented by another user', exists (
    select 1 from kaq_private.calendar_connections
    where user_id = v_user_b and provider = 'google' and external_subject_hash = repeat('a', 43)
  ));
  begin
    perform public.calendar_forget_connection(v_user_b, v_session_b, v_connection_b, 0);
  exception when sqlstate 'PT409' then v_failed := true;
  end;
  perform pg_temp.require_calendar_contract('active calendar connection cannot be forgotten', v_failed);
  v_failed := false;
  v_rotated_credential_revision := public.calendar_rotate_refresh_token(
    v_user_b, v_session_b, v_connection_b, 1, 'v1.abcdefghijklmnop.' || repeat('y', 22)
  );
  perform public.calendar_disconnect(v_user_b, v_session_b, v_connection_b, 0);
  perform pg_temp.require_calendar_contract('ordinary rotation leaves the original connection revision valid for disconnect',
    v_rotated_credential_revision = 2 and exists (
      select 1 from kaq_private.calendar_connections
      where id = v_connection_b and status = 'disconnected' and revision = 1 and credential_revision = 3
    ));
  insert into kaq_private.calendar_authorization_states(
    user_id, provider, locale, initiating_session_id, connection_revision_at_start,
    state, issued_at, expires_at, completed_at, connection_id
  ) values (
    v_user_b, 'google', 'ja', v_session_b, 0, 'completed',
    clock_timestamp() - interval '1 minute', clock_timestamp() + interval '5 minutes',
    clock_timestamp(), v_connection_b
  );
  delete from auth.users where id = v_user_b;
  perform pg_temp.require_calendar_contract('account deletion cascades completed calendar authorization', not exists (
    select 1 from kaq_private.calendar_authorization_states where user_id = v_user_b
  ));
  perform pg_temp.require_calendar_contract('account deletion cascades its calendar connection', not exists (
    select 1 from kaq_private.calendar_connections where user_id = v_user_b
  ));

  update auth.sessions set not_after = null where id = v_session_a;
  v_same_subject_authorization := public.calendar_begin_authorization(
    v_user_a, 'google', 'ja', v_session_a, repeat('j', 43),
    'v1.abcdefghijklmnop.' || repeat('r', 22),
    'v1.abcdefghijklmnop.' || repeat('s', 22), clock_timestamp() + interval '5 minutes'
  );
  select authorization_id into v_same_subject_consumed from public.calendar_consume_authorization(
    'google', repeat('j', 43), v_user_a, v_session_a
  );
  v_same_subject_connection := public.calendar_complete_authorization(
    v_same_subject_consumed, v_user_a, v_session_a, repeat('a', 43),
    'v1.abcdefghijklmnop.' || repeat('t', 22)
  );
  update public.learning_plans set revision = 2 where user_id = v_user_a and certification_id = 'clf-c02';
  select delivery_id, delivery_state, retry_not_before
    into v_reconnected_existing_delivery, v_active_returned_state, v_reserved_retry_not_before
    from public.calendar_reserve_delivery(
      v_user_a, v_session_a, v_same_subject_connection, 5, 'calendar-a', 'clf-c02', 'lesson-1', 2,
      repeat('m', 43), 'google-event-active-submitting-lesson-1'
    );
  perform pg_temp.require_calendar_contract('same-account reconnect restores only unsent delivery with its retry deadline',
    v_reconnected_existing_delivery = v_active_delivery and v_active_returned_state = 'retryable'
      and v_reserved_retry_not_before > clock_timestamp()
      and (select learning_plan_revision = 2 from kaq_private.calendar_delivery_reservations
        where id = v_active_delivery));
  perform public.calendar_disconnect(v_user_a, v_session_a, v_connection_a, 5);
  perform public.calendar_forget_connection(v_user_a, v_session_a, v_connection_a, 6);
  perform pg_temp.require_calendar_contract('forget removes only the disconnected owner connection and cascaded local reservations',
    not exists (select 1 from kaq_private.calendar_connections where id = v_connection_a)
      and not exists (select 1 from kaq_private.calendar_delivery_reservations where connection_id = v_connection_a)
      and not exists (
        select 1 from kaq_private.calendar_authorization_states
        where user_id = v_user_a and provider = 'google'
      ));
  begin
    perform public.calendar_resolve_unknown_delivery(
      v_user_a, v_session_a, v_changed_unknown_delivery, v_changed_unknown_revision, 4,
      'google-event-changed-subject-lesson-1', 'google-event-changed-subject-found-1'
    );
  exception when sqlstate 'PT412' then v_failed := true;
  end;
  perform pg_temp.require_calendar_contract('deleted connection and cascaded delivery reject unknown recovery', v_failed);
  v_failed := false;

  delete from auth.users where id = v_user_a;
  perform pg_temp.require_calendar_contract('user deletion cascades credentials', not exists (
    select 1 from kaq_private.calendar_connections where user_id = v_user_a
  ));
  perform pg_temp.require_calendar_contract('user deletion cascades authorization state', not exists (
    select 1 from kaq_private.calendar_authorization_states where user_id = v_user_a
  ));
  perform pg_temp.require_calendar_contract('user deletion cascades delivery reservations', not exists (
    select 1 from kaq_private.calendar_delivery_reservations where user_id = v_user_a
  ));
end
$contract$;

rollback;
