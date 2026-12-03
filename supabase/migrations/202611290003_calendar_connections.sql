-- OAuth の認可情報と予定の登録結果へのアクセスをサーバーに限る。
create table kaq_private.calendar_connections (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  provider text not null check (provider in ('google', 'outlook')),
  -- 外部アカウントを照合できるよう発行元と識別子のハッシュを保存する。
  external_subject_hash text not null check (external_subject_hash ~ '^[A-Za-z0-9_-]{43}$'),
  status text not null default 'active' check (status in ('active', 'disconnected')),
  refresh_token_sealed text check (
    refresh_token_sealed is null
    or (char_length(refresh_token_sealed) between 42 and 45020
      and refresh_token_sealed ~ '^v1\.[A-Za-z0-9_-]{16}\.[A-Za-z0-9_-]+$')
  ),
  credential_revision bigint not null default 1 check (credential_revision > 0),
  revision bigint not null default 0 check (revision >= 0),
  connected_at timestamptz not null default clock_timestamp(),
  updated_at timestamptz not null default clock_timestamp(),
  disconnected_at timestamptz,
  unique (user_id, provider),
  unique (id, user_id),
  check ((status = 'active') = (refresh_token_sealed is not null)),
  check ((status = 'disconnected') = (disconnected_at is not null))
);

create table kaq_private.calendar_authorization_states (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  provider text not null check (provider in ('google', 'outlook')),
  locale text not null check (locale in ('en', 'ja', 'zh-CN', 'zh-TW', 'ko', 'pt', 'fr', 'de', 'es', 'it')),
  initiating_session_id uuid not null references auth.sessions(id) on delete cascade,
  connection_revision_at_start bigint not null check (connection_revision_at_start >= 0),
  state_hash text check (state_hash is null or state_hash ~ '^[A-Za-z0-9_-]{43}$'),
  pkce_verifier_sealed text check (
    pkce_verifier_sealed is null
    or (char_length(pkce_verifier_sealed) between 42 and 45020
      and pkce_verifier_sealed ~ '^v1\.[A-Za-z0-9_-]{16}\.[A-Za-z0-9_-]+$')
  ),
  nonce_sealed text check (
    nonce_sealed is null
    or (char_length(nonce_sealed) between 42 and 45020
      and nonce_sealed ~ '^v1\.[A-Za-z0-9_-]{16}\.[A-Za-z0-9_-]+$')
  ),
  state text not null default 'started' check (state in ('started', 'exchanging', 'completed', 'expired', 'failed')),
  issued_at timestamptz not null default clock_timestamp(),
  expires_at timestamptz not null,
  consumed_at timestamptz,
  completed_at timestamptz,
  failure_code text check (failure_code is null or failure_code in (
    'consent_denied', 'code_exchange_failed', 'identity_verification_failed', 'invalid_callback'
  )),
  connection_id uuid references kaq_private.calendar_connections(id) on delete cascade,
  check (expires_at > issued_at and expires_at <= issued_at + interval '10 minutes'),
  check (consumed_at is null or (consumed_at >= issued_at and consumed_at <= expires_at)),
  check (completed_at is null or completed_at >= issued_at),
  check (
    (state in ('started', 'exchanging') and state_hash is not null and pkce_verifier_sealed is not null and nonce_sealed is not null)
    or (state in ('completed', 'expired', 'failed') and state_hash is null and pkce_verifier_sealed is null and nonce_sealed is null)
  ),
  check ((state = 'completed') = (connection_id is not null)),
  check ((state = 'completed') = (completed_at is not null))
);
create unique index calendar_authorization_one_active_idx
  on kaq_private.calendar_authorization_states(user_id, provider)
  where state in ('started', 'exchanging');
create unique index calendar_authorization_state_hash_idx
  on kaq_private.calendar_authorization_states(provider, state_hash)
  where state_hash is not null;

create table kaq_private.calendar_delivery_reservations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  connection_id uuid not null,
  external_calendar_id text not null check (length(external_calendar_id) between 1 and 1024),
  certification_id text not null check (length(certification_id) between 1 and 96),
  activity_id text not null check (length(activity_id) between 1 and 96),
  learning_plan_revision bigint not null check (learning_plan_revision >= 0),
  source_key_hash text not null check (source_key_hash ~ '^[A-Za-z0-9_-]{43}$'),
  provider_request_key text not null check (length(provider_request_key) between 1 and 255),
  -- 送信をclaimしたcredential世代。後続の通常refreshは結果確定を無効化しない。
  credential_revision bigint not null check (credential_revision > 0),
  -- 送信元外部アカウントの同一性。再認可後の回復照会でも接続先を取り違えない。
  connection_subject_hash text not null check (connection_subject_hash ~ '^[A-Za-z0-9_-]{43}$'),
  state text not null default 'reserved' check (state in ('reserved', 'submitting', 'retryable', 'created', 'existing', 'unknown', 'failed', 'abandoned')),
  delivery_revision bigint not null default 0 check (delivery_revision >= 0),
  attempt_count integer not null default 0 check (attempt_count >= 0),
  provider_event_id text check (provider_event_id is null or length(provider_event_id) between 1 and 1024),
  last_error_code text check (last_error_code is null or length(last_error_code) between 1 and 96),
  retry_not_before timestamptz,
  reserved_at timestamptz not null default clock_timestamp(),
  updated_at timestamptz not null default clock_timestamp(),
  completed_at timestamptz,
  foreign key (connection_id, user_id) references kaq_private.calendar_connections(id, user_id) on delete cascade,
  unique (connection_id, connection_subject_hash, source_key_hash),
  unique (connection_id, connection_subject_hash, provider_request_key),
  check ((state in ('created', 'existing')) = (provider_event_id is not null)),
  check (state in ('retryable', 'abandoned') or retry_not_before is null),
  check (completed_at is null or completed_at >= reserved_at)
);

create function kaq_private.calendar_delivery_immutable()
returns trigger language plpgsql set search_path = kaq_private as $$
begin
  if new.user_id is distinct from old.user_id
    or new.connection_id is distinct from old.connection_id
    or new.external_calendar_id is distinct from old.external_calendar_id
    or new.certification_id is distinct from old.certification_id
    or new.activity_id is distinct from old.activity_id
    or new.connection_subject_hash is distinct from old.connection_subject_hash
    or new.source_key_hash is distinct from old.source_key_hash
    or new.provider_request_key is distinct from old.provider_request_key then
    raise exception 'calendar delivery identity is immutable' using errcode = '22023';
  end if;
  if new.learning_plan_revision is distinct from old.learning_plan_revision and (
    not (
      (old.state in ('reserved', 'retryable') and new.state = old.state)
      or (old.state = 'abandoned' and new.state in ('reserved', 'retryable'))
    )
    or not exists (
      select 1 from public.learning_plans plan
      join public.learning_plan_items item using (user_id, certification_id)
      where plan.user_id = old.user_id and plan.certification_id = old.certification_id
        and plan.revision = new.learning_plan_revision and plan.status = 'active'
        and item.activity_id = old.activity_id
    )
  ) then
    raise exception 'calendar delivery plan revision is immutable after submission' using errcode = '22023';
  end if;
  if old.provider_event_id is not null and new.provider_event_id is distinct from old.provider_event_id then
    raise exception 'calendar provider event id is immutable' using errcode = '23505';
  end if;
  return new;
end
$$;
create trigger calendar_delivery_immutable
  before update on kaq_private.calendar_delivery_reservations
  for each row execute function kaq_private.calendar_delivery_immutable();

create function kaq_private.require_calendar_session(p_user_id uuid, p_session_id uuid)
returns void
language plpgsql security definer set search_path = kaq_private, auth as $$
declare v_now timestamptz := clock_timestamp();
begin
  perform 1 from auth.sessions session
    join auth.users auth_user on auth_user.id = session.user_id
    where session.id = p_session_id and session.user_id = p_user_id
      and (session.not_after is null or session.not_after > v_now)
      and auth_user.deleted_at is null and (auth_user.banned_until is null or auth_user.banned_until <= v_now);
  if not found then raise exception 'calendar session is not current' using errcode = '42501'; end if;
end
$$;

create procedure public.calendar_expire_authorizations(p_batch_size integer default 500)
language plpgsql security definer set search_path = kaq_private, public as $$
declare v_now timestamptz := clock_timestamp();
begin
  if p_batch_size is null or p_batch_size not between 1 and 1000 then
    raise exception 'invalid calendar authorization expiry batch size' using errcode = '22023';
  end if;
  with due_authorizations as (
    select id from calendar_authorization_states
      where state in ('started', 'exchanging') and expires_at <= v_now
      order by expires_at, id
      limit p_batch_size
      for update skip locked
  )
  update calendar_authorization_states as authorization_state
    set state = 'expired', state_hash = null, pkce_verifier_sealed = null, nonce_sealed = null
    from due_authorizations due
    where authorization_state.id = due.id;
end
$$;

alter table kaq_private.calendar_connections enable row level security;
alter table kaq_private.calendar_authorization_states enable row level security;
alter table kaq_private.calendar_delivery_reservations enable row level security;
revoke all on table kaq_private.calendar_connections, kaq_private.calendar_authorization_states,
  kaq_private.calendar_delivery_reservations
  from public, anon, authenticated, service_role;
revoke all on function kaq_private.calendar_delivery_immutable() from public, anon, authenticated, service_role;
revoke all on function kaq_private.require_calendar_session(uuid,uuid) from public, anon, authenticated, service_role;

create function public.calendar_begin_authorization(
  p_user_id uuid,
  p_provider text,
  p_locale text,
  p_initiating_session_id uuid,
  p_state_hash text,
  p_pkce_verifier_sealed text,
  p_nonce_sealed text,
  p_expires_at timestamptz
) returns uuid
language plpgsql security definer set search_path = kaq_private, public, auth as $$
declare
  v_connection_revision bigint := 0;
  v_now timestamptz := clock_timestamp();
  v_id uuid;
begin
  if p_user_id is null or p_provider is null or p_provider not in ('google', 'outlook')
    or p_locale is null or p_locale not in ('en', 'ja', 'zh-CN', 'zh-TW', 'ko', 'pt', 'fr', 'de', 'es', 'it')
    or p_initiating_session_id is null
    or p_state_hash is null or p_state_hash !~ '^[A-Za-z0-9_-]{43}$'
    or p_pkce_verifier_sealed is null or char_length(p_pkce_verifier_sealed) not between 42 and 45020
    or p_pkce_verifier_sealed !~ '^v1\.[A-Za-z0-9_-]{16}\.[A-Za-z0-9_-]+$'
    or p_nonce_sealed is null or char_length(p_nonce_sealed) not between 42 and 45020
    or p_nonce_sealed !~ '^v1\.[A-Za-z0-9_-]{16}\.[A-Za-z0-9_-]+$'
    or p_expires_at is null or p_expires_at <= v_now or p_expires_at > v_now + interval '10 minutes' then
    raise exception 'invalid calendar authorization start' using errcode = '22023';
  end if;

  perform 1 from auth.sessions session
    join auth.users auth_user on auth_user.id = session.user_id
    where session.id = p_initiating_session_id and session.user_id = p_user_id
      and session.created_at <= v_now + interval '5 seconds'
      and (session.not_after is null or session.not_after > v_now)
      and auth_user.deleted_at is null and (auth_user.banned_until is null or auth_user.banned_until <= v_now)
    for share of session, auth_user;
  if not found then raise exception 'calendar authorization session is not current' using errcode = '42501'; end if;

  update calendar_authorization_states
    set state = 'expired', state_hash = null, pkce_verifier_sealed = null, nonce_sealed = null
    where user_id = p_user_id and provider = p_provider and state in ('started', 'exchanging')
      and expires_at <= v_now;
  select revision into v_connection_revision from calendar_connections
    where user_id = p_user_id and provider = p_provider for key share;
  v_connection_revision := coalesce(v_connection_revision, 0);
  insert into calendar_authorization_states (
    user_id, provider, locale, initiating_session_id,
    connection_revision_at_start, state_hash, pkce_verifier_sealed, nonce_sealed, expires_at
  ) values (
    p_user_id, p_provider, p_locale, p_initiating_session_id,
    v_connection_revision, p_state_hash, p_pkce_verifier_sealed, p_nonce_sealed, p_expires_at
  ) returning id into v_id;
  return v_id;
end
$$;

create function public.calendar_consume_authorization(
  p_provider text,
  p_state_hash text,
  p_user_id uuid,
  p_initiating_session_id uuid
) returns table (
  authorization_id uuid, user_id uuid, locale text, pkce_verifier_sealed text, nonce_sealed text
)
language plpgsql security definer set search_path = kaq_private, public, auth as $$
declare v_state calendar_authorization_states%rowtype; v_now timestamptz := clock_timestamp();
begin
  select * into v_state from calendar_authorization_states
    where provider = p_provider and state_hash = p_state_hash for update;
  if not found or v_state.state <> 'started' or v_state.expires_at <= v_now
    or v_state.user_id <> p_user_id
    or v_state.initiating_session_id <> p_initiating_session_id then
    raise exception 'invalid calendar authorization callback' using errcode = '42501';
  end if;
  perform 1 from auth.sessions session
    join auth.users auth_user on auth_user.id = session.user_id
    where session.id = v_state.initiating_session_id and session.user_id = v_state.user_id
      and (session.not_after is null or session.not_after > v_now)
      and auth_user.deleted_at is null and (auth_user.banned_until is null or auth_user.banned_until <= v_now)
    for share of session, auth_user;
  if not found then raise exception 'calendar authorization session is no longer current' using errcode = '42501'; end if;
  update calendar_authorization_states set state = 'exchanging', consumed_at = v_now where id = v_state.id;
  return query select v_state.id, v_state.user_id, v_state.locale, v_state.pkce_verifier_sealed, v_state.nonce_sealed;
end
$$;

create function public.calendar_fail_authorization(
  p_authorization_id uuid,
  p_user_id uuid,
  p_session_id uuid,
  p_failure_code text
) returns void
language plpgsql security definer set search_path = kaq_private, public as $$
declare v_state calendar_authorization_states%rowtype;
begin
  perform kaq_private.require_calendar_session(p_user_id, p_session_id);
  if p_failure_code is null or p_failure_code not in (
    'consent_denied', 'code_exchange_failed', 'identity_verification_failed', 'invalid_callback'
  ) then
    raise exception 'invalid calendar authorization failure' using errcode = '22023';
  end if;
  select * into v_state from calendar_authorization_states where id = p_authorization_id for update;
  if not found or v_state.state not in ('started', 'exchanging')
    or v_state.user_id <> p_user_id
    or v_state.initiating_session_id <> p_session_id then
    raise exception 'invalid calendar authorization failure target' using errcode = '42501';
  end if;
  update calendar_authorization_states
    set state = 'failed', state_hash = null, pkce_verifier_sealed = null, nonce_sealed = null,
      failure_code = p_failure_code
    where id = v_state.id;
end
$$;

create function public.calendar_complete_authorization(
  p_authorization_id uuid,
  p_user_id uuid,
  p_initiating_session_id uuid,
  p_external_subject_hash text,
  p_refresh_token_sealed text
) returns uuid
language plpgsql security definer set search_path = kaq_private, public, auth as $$
declare
  v_state calendar_authorization_states%rowtype;
  v_connection calendar_connections%rowtype;
  v_connection_id uuid;
  v_now timestamptz := clock_timestamp();
begin
  if p_external_subject_hash is null or p_external_subject_hash !~ '^[A-Za-z0-9_-]{43}$'
    or p_refresh_token_sealed is null or char_length(p_refresh_token_sealed) not between 42 and 45020
    or p_refresh_token_sealed !~ '^v1\.[A-Za-z0-9_-]{16}\.[A-Za-z0-9_-]+$' then
    raise exception 'invalid calendar authorization result' using errcode = '22023';
  end if;
  select * into v_state from calendar_authorization_states where id = p_authorization_id for update;
  if not found or v_state.state <> 'exchanging' or v_state.expires_at <= v_now
    or v_state.user_id <> p_user_id
    or v_state.initiating_session_id <> p_initiating_session_id then
    raise exception 'invalid calendar authorization completion' using errcode = '42501';
  end if;
  perform 1 from auth.sessions session
    join auth.users auth_user on auth_user.id = session.user_id
    where session.id = v_state.initiating_session_id and session.user_id = v_state.user_id
      and (session.not_after is null or session.not_after > v_now)
      and auth_user.deleted_at is null and (auth_user.banned_until is null or auth_user.banned_until <= v_now)
    for share of session, auth_user;
  if not found then raise exception 'calendar authorization session is no longer current' using errcode = '42501'; end if;

  select * into v_connection from calendar_connections
    where user_id = v_state.user_id and provider = v_state.provider for update;
  if found and v_connection.revision <> v_state.connection_revision_at_start then
    raise exception 'calendar connection changed during authorization' using errcode = 'PT412';
  elsif not found and v_state.connection_revision_at_start <> 0 then
    raise exception 'calendar connection changed during authorization' using errcode = 'PT412';
  end if;

  if v_connection.id is null then
    insert into calendar_connections(user_id, provider, external_subject_hash, refresh_token_sealed, credential_revision)
      values (v_state.user_id, v_state.provider, p_external_subject_hash, p_refresh_token_sealed, 1)
      returning id into v_connection_id;
  else
    if v_connection.status = 'active' and v_connection.external_subject_hash <> p_external_subject_hash then
      raise exception 'disconnect the active calendar connection before changing the external identity' using errcode = 'PT409';
    end if;
    update calendar_connections
      set external_subject_hash = p_external_subject_hash, status = 'active', refresh_token_sealed = p_refresh_token_sealed,
        credential_revision = credential_revision + 1, revision = revision + 1,
        updated_at = v_now, disconnected_at = null
      where id = v_connection.id returning id into v_connection_id;
  end if;
  update calendar_authorization_states
    set state = 'completed', state_hash = null, pkce_verifier_sealed = null, nonce_sealed = null,
      completed_at = v_now, connection_id = v_connection_id
    where id = v_state.id;
  return v_connection_id;
end
$$;

create function public.calendar_disconnect(p_user_id uuid, p_session_id uuid, p_connection_id uuid, p_expected_revision bigint)
returns void
language plpgsql security definer set search_path = kaq_private, public as $$
declare v_connection calendar_connections%rowtype; v_now timestamptz := clock_timestamp();
begin
  perform kaq_private.require_calendar_session(p_user_id, p_session_id);
  select * into v_connection from calendar_connections where id = p_connection_id and user_id = p_user_id for update;
  if not found or p_expected_revision is null or p_expected_revision <> v_connection.revision then
    raise exception 'stale calendar connection' using errcode = 'PT412';
  end if;
  update calendar_connections set status = 'disconnected', refresh_token_sealed = null,
    credential_revision = credential_revision + 1, revision = revision + 1,
    updated_at = v_now, disconnected_at = v_now where id = v_connection.id;
  update calendar_authorization_states
    set state = 'failed', state_hash = null, pkce_verifier_sealed = null, nonce_sealed = null
    where user_id = v_connection.user_id and provider = v_connection.provider
      and state in ('started', 'exchanging');
  update calendar_delivery_reservations set state = 'abandoned',
    delivery_revision = delivery_revision + 1, updated_at = v_now, completed_at = coalesce(completed_at, v_now)
    where connection_id = v_connection.id and connection_subject_hash = v_connection.external_subject_hash
      and state in ('reserved', 'retryable');
  update calendar_delivery_reservations set state = 'unknown', retry_not_before = null,
    last_error_code = 'connection_disconnected', delivery_revision = delivery_revision + 1,
    updated_at = v_now, completed_at = v_now
    where connection_id = v_connection.id and connection_subject_hash = v_connection.external_subject_hash
      and state = 'submitting';
end
$$;

create function public.calendar_forget_connection(
  p_user_id uuid,
  p_session_id uuid,
  p_connection_id uuid,
  p_expected_revision bigint
) returns void
language plpgsql security definer set search_path = kaq_private, public as $$
declare v_connection calendar_connections%rowtype;
begin
  perform kaq_private.require_calendar_session(p_user_id, p_session_id);
  select * into v_connection from calendar_connections
    where id = p_connection_id and user_id = p_user_id for update;
  if not found or p_expected_revision is null or p_expected_revision <> v_connection.revision then
    raise exception 'stale calendar connection' using errcode = 'PT412';
  end if;
  if v_connection.status <> 'disconnected' then
    raise exception 'disconnect calendar connection before forgetting it' using errcode = 'PT409';
  end if;
  delete from calendar_authorization_states
    where user_id = v_connection.user_id and provider = v_connection.provider;
  delete from calendar_connections where id = v_connection.id and user_id = v_connection.user_id;
end
$$;

create function public.calendar_rotate_refresh_token(
  p_user_id uuid,
  p_session_id uuid,
  p_connection_id uuid,
  p_expected_credential_revision bigint,
  p_refresh_token_sealed text
) returns bigint
language plpgsql security definer set search_path = kaq_private, public as $$
declare v_connection calendar_connections%rowtype; v_revision bigint;
begin
  perform kaq_private.require_calendar_session(p_user_id, p_session_id);
  if p_refresh_token_sealed is null
    or char_length(p_refresh_token_sealed) not between 42 and 45020
    or p_refresh_token_sealed !~ '^v1\.[A-Za-z0-9_-]{16}\.[A-Za-z0-9_-]+$' then
    raise exception 'invalid calendar refresh credential' using errcode = '22023';
  end if;
  select * into v_connection from calendar_connections where id = p_connection_id and user_id = p_user_id for update;
  if not found or v_connection.status <> 'active' or p_expected_credential_revision is null
    or p_expected_credential_revision <> v_connection.credential_revision then
    raise exception 'stale calendar refresh credential' using errcode = 'PT412';
  end if;
  if v_connection.refresh_token_sealed = p_refresh_token_sealed then return v_connection.credential_revision; end if;
  update calendar_connections set refresh_token_sealed = p_refresh_token_sealed,
    credential_revision = credential_revision + 1, updated_at = clock_timestamp()
    where id = v_connection.id returning credential_revision into v_revision;
  return v_revision;
end
$$;

create function public.calendar_read_connection(
  p_user_id uuid,
  p_session_id uuid,
  p_provider text
) returns table (
  connection_id uuid,
  provider text,
  external_subject_hash text,
  refresh_token_sealed text,
  credential_revision bigint,
  revision bigint
)
language plpgsql security definer set search_path = kaq_private, public as $$
begin
  perform kaq_private.require_calendar_session(p_user_id, p_session_id);
  if p_provider is null or p_provider not in ('google', 'outlook') then
    raise exception 'invalid calendar provider' using errcode = '22023';
  end if;
  return query
    select connection.id, connection.provider, connection.external_subject_hash, connection.refresh_token_sealed,
      connection.credential_revision, connection.revision
    from calendar_connections connection
    where connection.user_id = p_user_id and connection.provider = p_provider and connection.status = 'active';
end
$$;

create function public.calendar_read_link(
  p_user_id uuid,
  p_session_id uuid,
  p_provider text
) returns table (
  connection_id uuid,
  status text,
  revision bigint
)
language plpgsql security definer set search_path = kaq_private, public as $$
begin
  perform kaq_private.require_calendar_session(p_user_id, p_session_id);
  if p_provider is null or p_provider not in ('google', 'outlook') then
    raise exception 'invalid calendar provider' using errcode = '22023';
  end if;
  return query
    select connection.id, connection.status, connection.revision
      from calendar_connections connection
      where connection.user_id = p_user_id and connection.provider = p_provider;
end
$$;

create function public.calendar_read_plan_items(
  p_user_id uuid,
  p_session_id uuid,
  p_certification_id text,
  p_expected_revision bigint
) returns table (
  learning_plan_revision bigint,
  activity_id text,
  kind text,
  planned_on date,
  minutes integer
)
language plpgsql security definer set search_path = kaq_private, public as $$
begin
  perform kaq_private.require_calendar_session(p_user_id, p_session_id);
  if p_certification_id is null or length(p_certification_id) not between 1 and 96
    or p_expected_revision is null or p_expected_revision < 0 then
    raise exception 'invalid calendar learning plan reference' using errcode = '22023';
  end if;
  if not exists (
    select 1 from public.learning_plans plan
    where plan.user_id = p_user_id and plan.certification_id = p_certification_id
      and plan.revision = p_expected_revision and plan.status = 'active'
  ) then
    return;
  end if;
  return query
    select plan.revision, item.activity_id, item.kind, item.planned_on, item.minutes
    from public.learning_plans plan
    join public.learning_plan_items item using (user_id, certification_id)
    where plan.user_id = p_user_id and plan.certification_id = p_certification_id
      and plan.revision = p_expected_revision and plan.status = 'active'
    order by item.position;
end
$$;

create function public.calendar_reserve_delivery(
  p_user_id uuid,
  p_session_id uuid,
  p_connection_id uuid,
  p_expected_connection_revision bigint,
  p_external_calendar_id text,
  p_certification_id text,
  p_activity_id text,
  p_learning_plan_revision bigint,
  p_source_key_hash text,
  p_provider_request_key text
) returns table (
  delivery_id uuid, delivery_state text, delivery_revision bigint, provider_request_key text,
  credential_revision bigint, retry_not_before timestamptz, submission_lease_expires_at timestamptz
)
language plpgsql security definer set search_path = kaq_private, public as $$
declare
  v_connection calendar_connections%rowtype;
  v_delivery calendar_delivery_reservations%rowtype;
  v_now timestamptz := clock_timestamp();
begin
  perform kaq_private.require_calendar_session(p_user_id, p_session_id);
  if p_external_calendar_id is null or length(p_external_calendar_id) not between 1 and 1024
    or p_certification_id is null or length(p_certification_id) not between 1 and 96
    or p_activity_id is null or length(p_activity_id) not between 1 and 96
    or p_expected_connection_revision is null or p_expected_connection_revision < 0
    or p_learning_plan_revision is null or p_learning_plan_revision < 0
    or p_source_key_hash is null or p_source_key_hash !~ '^[A-Za-z0-9_-]{43}$'
    or p_provider_request_key is null or length(p_provider_request_key) not between 1 and 255 then
    raise exception 'invalid calendar delivery reservation' using errcode = '22023';
  end if;
  select * into v_connection from calendar_connections where id = p_connection_id and user_id = p_user_id for key share;
  if not found or p_expected_connection_revision <> v_connection.revision then
    raise exception 'stale calendar connection for delivery reservation' using errcode = 'PT412';
  end if;
  if v_connection.status <> 'active' or v_connection.refresh_token_sealed is null then
    raise exception 'calendar connection is not active' using errcode = 'PT409';
  end if;
  perform 1 from public.learning_plans
    where user_id = v_connection.user_id and certification_id = p_certification_id
      and revision = p_learning_plan_revision and status = 'active'
    for share;
  if not found then raise exception 'stale learning plan for calendar delivery' using errcode = 'PT412'; end if;
  perform 1 from public.learning_plan_items
    where user_id = v_connection.user_id and certification_id = p_certification_id
      and activity_id = p_activity_id;
  if not found then raise exception 'calendar activity is not in the current learning plan' using errcode = 'PT412'; end if;
  insert into calendar_delivery_reservations(
    user_id, connection_id, external_calendar_id, certification_id, activity_id, learning_plan_revision,
    source_key_hash, provider_request_key, credential_revision, connection_subject_hash
  ) values (
    v_connection.user_id, v_connection.id, p_external_calendar_id, p_certification_id, p_activity_id,
    p_learning_plan_revision, p_source_key_hash, p_provider_request_key, v_connection.credential_revision,
    v_connection.external_subject_hash
  ) on conflict (connection_id, connection_subject_hash, source_key_hash) do nothing;
  select * into v_delivery from calendar_delivery_reservations
    where connection_id = p_connection_id and connection_subject_hash = v_connection.external_subject_hash
      and source_key_hash = p_source_key_hash for update;
  if v_delivery.external_calendar_id <> p_external_calendar_id
    or v_delivery.certification_id <> p_certification_id or v_delivery.activity_id <> p_activity_id
    or v_delivery.provider_request_key <> p_provider_request_key then
    raise exception 'calendar delivery source key was reused with another payload' using errcode = '23505';
  end if;
  -- 切断時に未送信と確定した予約だけを、同一アカウントでの再確認後に復帰させる。
  if v_delivery.state = 'abandoned' then
    update calendar_delivery_reservations as reservation
      set state = case when reservation.retry_not_before is null then 'reserved' else 'retryable' end,
        learning_plan_revision = p_learning_plan_revision,
        credential_revision = v_connection.credential_revision,
        delivery_revision = reservation.delivery_revision + 1,
        updated_at = v_now, completed_at = null
      where reservation.id = v_delivery.id
      returning reservation.* into v_delivery;
  elsif v_delivery.learning_plan_revision <> p_learning_plan_revision
    and v_delivery.state in ('reserved', 'retryable') then
    update calendar_delivery_reservations as reservation
      set learning_plan_revision = p_learning_plan_revision,
        delivery_revision = reservation.delivery_revision + 1, updated_at = v_now
      where reservation.id = v_delivery.id and reservation.state in ('reserved', 'retryable')
      returning reservation.* into v_delivery;
  end if;
  -- Provider POSTの期限より長いlease切れ後もrequest keyを保持し、再送ではなく照会へ移す。
  if v_delivery.state = 'submitting' and v_delivery.updated_at <= v_now - interval '60 seconds' then
    update calendar_delivery_reservations as reservation
      set state = 'unknown', retry_not_before = null, last_error_code = 'submission_lease_expired',
        delivery_revision = reservation.delivery_revision + 1, updated_at = v_now, completed_at = v_now
      where reservation.id = v_delivery.id and reservation.state = 'submitting'
        and reservation.updated_at <= v_now - interval '60 seconds'
      returning reservation.* into v_delivery;
  end if;
  return query select v_delivery.id, v_delivery.state, v_delivery.delivery_revision,
    v_delivery.provider_request_key, v_delivery.credential_revision, v_delivery.retry_not_before,
    case when v_delivery.state = 'submitting' then v_delivery.updated_at + interval '60 seconds' else null end;
end
$$;

create function public.calendar_claim_delivery(p_user_id uuid, p_session_id uuid, p_delivery_id uuid, p_expected_delivery_revision bigint)
returns table (
  provider_request_key text, refresh_token_sealed text, credential_revision bigint, delivery_revision bigint,
  retry_not_before timestamptz
)
language plpgsql security definer set search_path = kaq_private, public as $$
declare
  v_delivery calendar_delivery_reservations%rowtype;
  v_connection calendar_connections%rowtype;
  v_now timestamptz := clock_timestamp();
begin
  perform kaq_private.require_calendar_session(p_user_id, p_session_id);
  select * into v_delivery from calendar_delivery_reservations where id = p_delivery_id and user_id = p_user_id for update;
  if not found or p_expected_delivery_revision is null or p_expected_delivery_revision <> v_delivery.delivery_revision
    or v_delivery.state not in ('reserved', 'retryable') then
    raise exception 'stale calendar delivery reservation' using errcode = 'PT412';
  end if;
  if v_delivery.retry_not_before is not null and v_delivery.retry_not_before > v_now then
    raise exception 'calendar delivery retry is not due' using errcode = 'PT429';
  end if;
  select * into v_connection from calendar_connections where id = v_delivery.connection_id for key share;
  if not found or v_connection.status <> 'active' or v_connection.refresh_token_sealed is null
    or v_connection.external_subject_hash <> v_delivery.connection_subject_hash then
    raise exception 'calendar delivery credentials changed' using errcode = 'PT412';
  end if;
  perform 1 from public.learning_plans
    where user_id = v_delivery.user_id and certification_id = v_delivery.certification_id
      and revision = v_delivery.learning_plan_revision and status = 'active'
    for share;
  if not found then raise exception 'stale learning plan for calendar delivery' using errcode = 'PT412'; end if;
  perform 1 from public.learning_plan_items
    where user_id = v_delivery.user_id and certification_id = v_delivery.certification_id
      and activity_id = v_delivery.activity_id;
  if not found then raise exception 'calendar activity is no longer in the current learning plan' using errcode = 'PT412'; end if;
  update calendar_delivery_reservations as reservation
    set state = 'submitting', credential_revision = v_connection.credential_revision,
      attempt_count = reservation.attempt_count + 1, delivery_revision = reservation.delivery_revision + 1,
      updated_at = v_now, last_error_code = null, retry_not_before = null
    where reservation.id = v_delivery.id
    returning reservation.delivery_revision into v_delivery.delivery_revision;
  return query select v_delivery.provider_request_key, v_connection.refresh_token_sealed,
    v_connection.credential_revision, v_delivery.delivery_revision, null::timestamptz;
end
$$;

create function public.calendar_record_delivery_result(
  p_user_id uuid,
  p_session_id uuid,
  p_delivery_id uuid,
  p_expected_delivery_revision bigint,
  p_result_state text,
  p_provider_event_id text default null,
  p_error_code text default null,
  p_retry_after_seconds integer default null
) returns bigint
language plpgsql security definer set search_path = kaq_private, public as $$
declare
  v_delivery calendar_delivery_reservations%rowtype;
  v_connection calendar_connections%rowtype;
  v_now timestamptz := clock_timestamp();
begin
  perform kaq_private.require_calendar_session(p_user_id, p_session_id);
  if p_result_state is null or p_result_state not in ('created', 'existing', 'unknown', 'retryable', 'failed')
    or (p_result_state in ('created', 'existing') and (p_provider_event_id is null or length(p_provider_event_id) not between 1 and 1024))
    or (p_result_state not in ('created', 'existing') and p_provider_event_id is not null)
    or (p_error_code is not null and length(p_error_code) not between 1 and 96)
    or (p_retry_after_seconds is not null and p_retry_after_seconds < 1)
    or (p_retry_after_seconds is not null and p_result_state <> 'retryable') then
    raise exception 'invalid calendar delivery result' using errcode = '22023';
  end if;
  select * into v_delivery from calendar_delivery_reservations
    where id = p_delivery_id and user_id = p_user_id;
  if not found then
    raise exception 'stale calendar delivery result' using errcode = 'PT412';
  end if;
  select * into v_connection from calendar_connections
    where id = v_delivery.connection_id and user_id = p_user_id for share;
  if not found or v_connection.status <> 'active'
    or v_connection.external_subject_hash <> v_delivery.connection_subject_hash then
    raise exception 'stale calendar delivery result' using errcode = 'PT412';
  end if;
  select * into v_delivery from calendar_delivery_reservations
    where id = p_delivery_id and user_id = p_user_id for update;
  if not found or v_delivery.state <> 'submitting' or p_expected_delivery_revision is null
    or p_expected_delivery_revision <> v_delivery.delivery_revision then
    raise exception 'stale calendar delivery result' using errcode = 'PT412';
  end if;
  if v_delivery.provider_event_id is not null and v_delivery.provider_event_id <> p_provider_event_id then
    raise exception 'calendar provider event id changed' using errcode = '23505';
  end if;
  update calendar_delivery_reservations
    set state = p_result_state, provider_event_id = coalesce(provider_event_id, p_provider_event_id),
      last_error_code = p_error_code,
      retry_not_before = case
        when p_result_state = 'retryable' and p_retry_after_seconds is not null
          then v_now + make_interval(secs => p_retry_after_seconds)
        else null
      end,
      delivery_revision = delivery_revision + 1, updated_at = v_now,
      completed_at = case when p_result_state in ('created', 'existing', 'unknown', 'failed') then v_now else null end
    where id = v_delivery.id returning delivery_revision into v_delivery.delivery_revision;
  return v_delivery.delivery_revision;
end
$$;

create function public.calendar_resolve_unknown_delivery(
  p_user_id uuid,
  p_session_id uuid,
  p_delivery_id uuid,
  p_expected_delivery_revision bigint,
  p_expected_connection_revision bigint,
  p_provider_request_key text,
  p_provider_event_id text
) returns bigint
language plpgsql security definer set search_path = kaq_private, public as $$
declare
  v_delivery calendar_delivery_reservations%rowtype;
  v_connection calendar_connections%rowtype;
  v_now timestamptz := clock_timestamp();
begin
  perform kaq_private.require_calendar_session(p_user_id, p_session_id);
  if p_expected_connection_revision is null or p_expected_connection_revision < 0
    or p_provider_request_key is null or length(p_provider_request_key) not between 1 and 255
    or p_provider_event_id is null or length(p_provider_event_id) not between 1 and 1024 then
    raise exception 'invalid calendar unknown-delivery resolution' using errcode = '22023';
  end if;
  select * into v_delivery from calendar_delivery_reservations
    where id = p_delivery_id and user_id = p_user_id;
  if not found then
    raise exception 'stale calendar unknown-delivery resolution' using errcode = 'PT412';
  end if;
  select * into v_connection from calendar_connections
    where id = v_delivery.connection_id and user_id = p_user_id for share;
  -- 結果保存はdelivery revisionでCASし、同一アカウントのrefresh／再認可はsubject snapshotで照合する。
  if not found or p_expected_connection_revision <> v_connection.revision then
    raise exception 'stale calendar unknown-delivery connection' using errcode = 'PT412';
  end if;
  if v_connection.status <> 'active' or v_connection.provider <> 'google'
    or v_connection.external_subject_hash <> v_delivery.connection_subject_hash then
    raise exception 'calendar unknown-delivery recovery is unavailable' using errcode = 'PT409';
  end if;
  select * into v_delivery from calendar_delivery_reservations
    where id = p_delivery_id and user_id = p_user_id for update;
  if not found or v_delivery.state <> 'unknown' or p_expected_delivery_revision is null
    or p_expected_delivery_revision <> v_delivery.delivery_revision then
    raise exception 'stale calendar unknown-delivery resolution' using errcode = 'PT412';
  end if;
  if v_delivery.provider_request_key <> p_provider_request_key then
    raise exception 'calendar provider request key does not match delivery' using errcode = '23505';
  end if;
  update calendar_delivery_reservations
    set state = 'existing', provider_event_id = coalesce(provider_event_id, p_provider_event_id),
      retry_not_before = null, last_error_code = null, delivery_revision = delivery_revision + 1,
      updated_at = v_now, completed_at = v_now
    where id = v_delivery.id
    returning delivery_revision into v_delivery.delivery_revision;
  return v_delivery.delivery_revision;
end
$$;

revoke all on function public.calendar_begin_authorization(uuid,text,text,uuid,text,text,text,timestamptz),
  public.calendar_consume_authorization(text,text,uuid,uuid),
  public.calendar_fail_authorization(uuid,uuid,uuid,text),
  public.calendar_complete_authorization(uuid,uuid,uuid,text,text),
  public.calendar_disconnect(uuid,uuid,uuid,bigint),
  public.calendar_forget_connection(uuid,uuid,uuid,bigint),
  public.calendar_rotate_refresh_token(uuid,uuid,uuid,bigint,text),
  public.calendar_read_connection(uuid,uuid,text),
  public.calendar_read_link(uuid,uuid,text),
  public.calendar_read_plan_items(uuid,uuid,text,bigint),
  public.calendar_reserve_delivery(uuid,uuid,uuid,bigint,text,text,text,bigint,text,text),
  public.calendar_claim_delivery(uuid,uuid,uuid,bigint),
  public.calendar_record_delivery_result(uuid,uuid,uuid,bigint,text,text,text,integer),
  public.calendar_resolve_unknown_delivery(uuid,uuid,uuid,bigint,bigint,text,text)
  from public, anon, authenticated, service_role;
revoke all on procedure public.calendar_expire_authorizations(integer)
  from public, anon, authenticated, service_role;
grant execute on function public.calendar_begin_authorization(uuid,text,text,uuid,text,text,text,timestamptz),
  public.calendar_consume_authorization(text,text,uuid,uuid),
  public.calendar_fail_authorization(uuid,uuid,uuid,text),
  public.calendar_complete_authorization(uuid,uuid,uuid,text,text),
  public.calendar_disconnect(uuid,uuid,uuid,bigint),
  public.calendar_forget_connection(uuid,uuid,uuid,bigint),
  public.calendar_rotate_refresh_token(uuid,uuid,uuid,bigint,text),
  public.calendar_read_connection(uuid,uuid,text),
  public.calendar_read_link(uuid,uuid,text),
  public.calendar_read_plan_items(uuid,uuid,text,bigint),
  public.calendar_reserve_delivery(uuid,uuid,uuid,bigint,text,text,text,bigint,text,text),
  public.calendar_claim_delivery(uuid,uuid,uuid,bigint),
  public.calendar_record_delivery_result(uuid,uuid,uuid,bigint,text,text,text,integer),
  public.calendar_resolve_unknown_delivery(uuid,uuid,uuid,bigint,bigint,text,text)
  to service_role;
grant execute on procedure public.calendar_expire_authorizations(integer) to service_role;

do $$
begin
  if exists (select 1 from pg_available_extensions where name = 'pg_cron')
    and position('pg_cron' in coalesce(current_setting('shared_preload_libraries', true), '')) > 0 then
    execute 'create extension if not exists pg_cron with schema pg_catalog';
    if to_regprocedure('cron.schedule(text,text,text)') is null then
      raise exception 'pg_cron schedule function is unavailable';
    end if;
    perform cron.unschedule(jobid) from cron.job
      where jobname = 'kaq-expire-calendar-authorizations';
    perform cron.schedule(
      'kaq-expire-calendar-authorizations',
      '* * * * *',
      'call public.calendar_expire_authorizations(500)'
    );
  else
    raise notice 'pg_cron is unavailable; production must enable pg_cron and verify the calendar authorization expiry schedule';
  end if;
end
$$;
