-- 提出済み模試の最新1件だけを所有者固定・世代検査付きで返す。
-- 旧移行データはsubmitted_at/started_atが欠けるため、exam eventの回答日時を補助的に使う。
create index exam_sessions_user_cert_submitted_idx
  on public.exam_sessions (user_id, certification_id, submitted_at desc, exam_id asc)
  where state = 'submitted';

create index learning_events_user_cert_exam_answered_idx
  on public.learning_events (user_id, certification_id, exam_id, answered_at desc)
  where mode = 'exam';

create index learning_events_user_question_scope_idx
  on public.learning_events (user_id, question_id);

-- 問題IDは資格をまたいで照合し、受信順を保って必要な列だけを返す。
create function public.load_course_history_v2(p_question_ids text[], p_certification_id text, p_expected_generation bigint)
returns jsonb language plpgsql security definer set search_path = public, auth as $$
declare
  v_user_id uuid := public.require_learning_generation(p_expected_generation);
  v_result jsonb;
begin
  if p_question_ids is null or p_certification_id is null then
    raise exception 'question scope is required' using errcode = '22023';
  end if;
  select coalesce(jsonb_agg(to_jsonb(event_row) - 'received_at' order by event_row.received_at, event_row.event_id), '[]'::jsonb)
  into v_result
  from (
    select event.schema_version, event.question_id, event.question_revision, event.category,
      event.source_version, event.answered_at, event.selected, event.correct, event.answer_format,
      event.is_correct, event.duration_ms, event.attempt_number, event.prior_incorrect_count,
      event.mode, event.exam_id, event.review_correct, event.reward, event.certification_id,
      event.event_id, event.received_at
    from public.learning_events event
    where event.user_id = v_user_id and (
      event.question_id = any(p_question_ids)
      or (event.mode = 'exam' and event.certification_id = p_certification_id)
    )
  ) event_row;
  return v_result;
end $$;

revoke all on function public.load_course_history_v2(text[],text,bigint) from public, anon;
grant execute on function public.load_course_history_v2(text[],text,bigint) to authenticated;

create function public.load_latest_submitted_exam_v2(
  p_certification_id text,
  p_expected_generation bigint
) returns table(
  exam_id uuid,
  certification_id text,
  deadline_at timestamptz,
  "position" integer,
  presentation jsonb,
  question_order jsonb,
  revision bigint,
  state text,
  started_at timestamptz,
  submitted_at timestamptz
)
language plpgsql security definer set search_path = public, auth as $$
declare
  v_user_id uuid := public.require_learning_generation(p_expected_generation);
  v_has_legacy boolean;
  v_invalid_exam_id uuid;
  v_missing_exam_id uuid;
begin
  if p_certification_id is null or length(p_certification_id) not between 1 and 80 then
    raise exception 'invalid certification id' using errcode = '22023';
  end if;

  select exists (
    select 1
    from public.exam_sessions session
    where session.user_id = v_user_id
      and session.certification_id = p_certification_id
      and session.state = 'submitted'
      and session.submitted_at is null
      and session.started_at is null
  ) into v_has_legacy;

  -- 現行のpickLatestSubmittedと同じく、旧日時候補があるときだけ全exam eventの
  -- session所属を検査する。無関係なeventを静かに捨てて選択結果を変えない。
  if v_has_legacy and exists (
    select 1
    from public.learning_events event
    where event.user_id = v_user_id
      and event.certification_id = p_certification_id
      and event.mode = 'exam'
      and not exists (
        select 1
        from public.exam_sessions session
        where session.user_id = v_user_id
          and session.exam_id = event.exam_id
          and session.certification_id = p_certification_id
          and session.state = 'submitted'
      )
  ) then
    raise exception 'Unknown submitted exam event source.' using errcode = '22023';
  end if;

  -- Date.parse相当の有限値検査。submitted_atがある場合はstarted_atを評価しない。
  select session.exam_id
    into v_invalid_exam_id
  from public.exam_sessions session
  where session.user_id = v_user_id
    and session.certification_id = p_certification_id
    and session.state = 'submitted'
    and (
      (session.submitted_at is not null and not isfinite(session.submitted_at))
      or (session.submitted_at is null and session.started_at is not null and not isfinite(session.started_at))
    )
  order by session.exam_id
  limit 1;
  if v_invalid_exam_id is not null then
    raise exception 'Invalid submitted exam date: session:%', v_invalid_exam_id
      using errcode = '22023';
  end if;

  -- 旧形式では全eventの日時を検査する。現行JSが不正な別exam eventも拒否する契約を維持する。
  if v_has_legacy and exists (
    select 1
    from public.learning_events event
    where event.user_id = v_user_id
      and event.certification_id = p_certification_id
      and event.mode = 'exam'
      and not isfinite(event.answered_at)
  ) then
    raise exception 'Invalid submitted exam date: event' using errcode = '22023';
  end if;

  -- submitted_at -> started_at -> 旧eventの最大answered_at の順を維持する。
  select candidate.exam_id
    into v_missing_exam_id
  from (
    select
      session.exam_id,
      coalesce(
        session.submitted_at,
        session.started_at,
        (
          select max(event.answered_at)
          from public.learning_events event
          where event.user_id = v_user_id
            and event.exam_id = session.exam_id
            and event.certification_id = p_certification_id
            and event.mode = 'exam'
        )
      ) as chronology
    from public.exam_sessions session
    where session.user_id = v_user_id
      and session.certification_id = p_certification_id
      and session.state = 'submitted'
  ) candidate
  where candidate.chronology is null
  limit 1;
  if v_missing_exam_id is not null then
    raise exception 'Submitted exam date unavailable: %', v_missing_exam_id
      using errcode = '22023';
  end if;

  return query
  select
    session.exam_id,
    session.certification_id,
    session.deadline_at,
    session.position,
    session.presentation,
    session.question_order,
    session.revision,
    session.state,
    session.started_at,
    session.submitted_at
  from public.exam_sessions session
  where session.user_id = v_user_id
    and session.certification_id = p_certification_id
    and session.state = 'submitted'
  order by
    date_trunc('milliseconds', coalesce(
      session.submitted_at,
      session.started_at,
      (
        select max(event.answered_at)
        from public.learning_events event
        where event.user_id = v_user_id
          and event.exam_id = session.exam_id
          and event.certification_id = p_certification_id
          and event.mode = 'exam'
      )
    )) desc,
    session.exam_id asc
  limit 1;
end $$;

revoke all on function public.load_latest_submitted_exam_v2(text,bigint) from public, anon;
grant execute on function public.load_latest_submitted_exam_v2(text,bigint) to authenticated;
