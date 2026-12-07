-- #254 P1: move an unfinished final draft to the current catalog when the
-- previous full lesson delivery is no longer published.  Submitted sessions
-- remain immutable; only one unfinished session is migrated in place.

create function public.migrate_fundamentals_final_draft_current_candidate(
  p_user_id uuid, p_unit_id text, p_content_version text, p_generation bigint
) returns void language plpgsql security definer set search_path = public, auth, extensions as $$
declare
  v_catalog public.published_fundamentals_catalogs%rowtype;
  v_old_catalog public.published_fundamentals_catalogs%rowtype;
  v_candidate public.fundamentals_progress_current_candidate%rowtype;
  v_session public.fundamentals_final_sessions%rowtype;
  v_old_version text;
  v_source jsonb;
  v_old_progress jsonb;
  v_current_progress jsonb;
  v_completed_slides jsonb;
  v_completed_checkpoints jsonb;
  v_completed_count integer;
  v_plan_count integer;
  v_old_plan_count integer;
  v_responses jsonb;
  v_response_count integer;
  v_mapped_response_count integer;
  v_draft_count integer;
  v_start_hash bytea;
begin
  if p_user_id is null or nullif(p_unit_id, '') is null
     or nullif(p_content_version, '') is null or p_generation is null or p_generation < 0 then
    raise exception 'invalid fundamentals draft migration' using errcode = '22023';
  end if;
  -- During the parallel phase the legacy RPC can still serve the old full
  -- delivery.  Migration is only needed after that source has retired.
  if to_regclass('public.fundamentals_unit_progress') is not null then return; end if;
  if current_setting('kaq.fundamentals_draft_migration', true) = 'on' then return; end if;
  select * into v_catalog
    from public.published_fundamentals_catalogs
   where unit_id = p_unit_id and content_version = p_content_version;
  if not found then raise exception 'candidate lesson catalog not found' using errcode = '22023'; end if;
  -- 履歴読込は過去の全版を参照するため、最新以外への移行を行わない。
  if p_content_version is distinct from (
    select content_version from public.published_fundamentals_catalogs
     where unit_id = p_unit_id order by published_at desc, content_version desc limit 1
  ) then return; end if;
  perform pg_advisory_xact_lock(hashtextextended(
    p_user_id::text || ':candidate:unit:' || p_unit_id, 207006));
  select count(*) into v_plan_count from jsonb_array_elements(v_catalog.plan);
  if exists (
    select 1 from public.fundamentals_final_sessions
     where user_id = p_user_id and unit_id = p_unit_id
       and content_version = p_content_version and state = 'draft'
  ) then return; end if;
  select count(*) into v_draft_count
    from public.fundamentals_final_sessions
   where user_id = p_user_id and unit_id = p_unit_id and state = 'draft';
  if v_draft_count = 0 then return; end if;
  if v_draft_count <> 1 then
    raise exception 'fundamentals draft migration is incompatible: multiple unfinished drafts exist'
      using errcode = '55000';
  end if;
  select * into v_session
    from public.fundamentals_final_sessions
   where user_id = p_user_id and unit_id = p_unit_id and state = 'draft'
   order by started_at, session_id
   limit 1 for update;
  v_old_version := v_session.content_version;
  select * into v_old_catalog
    from public.published_fundamentals_catalogs
   where unit_id = p_unit_id and content_version = v_old_version;
  if not found then
    raise exception 'fundamentals draft migration is incompatible: historical catalog is unavailable'
      using errcode = '55000';
  end if;
  select count(*) into v_old_plan_count from jsonb_array_elements(v_old_catalog.plan);
  if jsonb_array_length(v_old_catalog.final_questions) <>
     jsonb_array_length(v_session.question_order) then
    raise exception 'fundamentals draft migration is incompatible: final question order length changed'
      using errcode = '55000';
  end if;
  -- A draft may be migrated only when its old plan and the current plan have
  -- the same ordered step identities and assessment targets. Matching as a
  -- set would make a reordered step point at the wrong saved position.
  if exists (
    select 1
      from jsonb_array_elements(v_old_catalog.plan) with ordinality old_step(value, ordinality)
      full join jsonb_array_elements(v_catalog.plan) with ordinality current_step(value, ordinality)
        on current_step.ordinality = old_step.ordinality
     where old_step.value->>'id' is distinct from current_step.value->>'id'
        or old_step.value->>'kind' is distinct from current_step.value->>'kind'
        or coalesce(old_step.value->'question', '{}'::jsonb) is distinct from
           coalesce(current_step.value->'question', '{}'::jsonb)
  ) then
    raise exception 'fundamentals draft migration is incompatible: lesson plan changed'
      using errcode = '55000';
  end if;
  -- Do not migrate a final answer when the question's scoring contract has
  -- changed.  A revision-only wording change is safe only if choices,
  -- required count, polarity, and correct choices remain identical.
  if exists (
    select 1
      from jsonb_array_elements(v_session.question_order) with ordinality old_question(value, ordinality)
      full join jsonb_array_elements(v_catalog.final_questions) with ordinality current_question(value, ordinality)
        on current_question.ordinality = old_question.ordinality
     where coalesce(old_question.value->>'questionId', old_question.value->>'id') is distinct from
           coalesce(current_question.value->>'questionId', current_question.value->>'id')
        or old_question.value->>'requiredChoices' is distinct from current_question.value->>'requiredChoices'
        or old_question.value->>'selectionPolarity' is distinct from current_question.value->>'selectionPolarity'
        or old_question.value->'choiceIds' is distinct from current_question.value->'choiceIds'
        or old_question.value->'correctChoiceIds' is distinct from current_question.value->'correctChoiceIds'
  ) then
    raise exception 'fundamentals draft migration is incompatible: final question scoring contract changed'
      using errcode = '55000';
  end if;

  select * into v_candidate
    from public.fundamentals_progress_current_candidate
   where user_id = p_user_id and unit_id = p_unit_id and generation = p_generation
   for update;
  if not found then
    raise exception 'fundamentals draft migration is incompatible: current progress is unavailable'
      using errcode = '55000';
  end if;
  v_source := coalesce(v_candidate.snapshot->'legacy'->'sourceSnapshot', '{}'::jsonb);
  v_old_progress := v_source->'byVersion'->v_old_version;
  v_current_progress := v_source->'byVersion'->p_content_version;
  if v_old_progress is null or v_current_progress is null
     or v_current_progress->>'activeFinalSessionId' is not null
     or v_current_progress->>'passedAt' is not null
     or (v_old_progress->>'furthestPlanPosition')::integer <> v_old_plan_count then
    raise exception 'fundamentals draft migration is incompatible: progress state cannot be preserved'
      using errcode = '55000';
  end if;

  -- A step is carried only when its ID still belongs to the current plan.
  -- The ordered prefix prevents an old plan from manufacturing progress past
  -- a newly inserted required step.
  with ordered as (
    select item.value, item.ordinality,
      bool_and(
        coalesce(v_old_progress->'completedSlideIds', '[]'::jsonb)
          ? (item.value->>'id')
        or coalesce(v_old_progress->'completedCheckpointIds', '[]'::jsonb)
          ? (item.value->>'id')
      ) over (order by item.ordinality rows between unbounded preceding and current row) as complete
      from jsonb_array_elements(v_catalog.plan) with ordinality item(value, ordinality)
  )
  select
    coalesce(jsonb_agg(value->>'id' order by ordinality) filter (where value->>'kind' = 'slide' and complete), '[]'::jsonb),
    coalesce(jsonb_agg(value->>'id' order by ordinality) filter (where value->>'kind' = 'checkpoint' and complete), '[]'::jsonb),
    count(*) filter (where complete)
    into v_completed_slides, v_completed_checkpoints, v_completed_count
    from ordered;
  if v_completed_count <> v_plan_count then
    raise exception 'fundamentals draft migration is incompatible: required lesson steps are incomplete'
      using errcode = '55000';
  end if;

  -- Keep only responses whose question and choice IDs still exist.  This is
  -- deliberately conservative: changed questions are left unanswered rather
  -- than graded against a different choice set.
  select coalesce(jsonb_object_agg((current_item.ordinality - 1)::text,
      jsonb_build_object(
        'questionRef', jsonb_build_object(
          'questionId', coalesce(current_item.value->>'id', current_item.value->>'questionId'),
          'revision', (current_item.value->>'revision')::integer,
          'sourceVersion', coalesce(current_item.value->>'version', current_item.value->>'sourceVersion')),
        'selected', old_value.value->'selected',
        'selectedAt', coalesce(old_value.value->'selectedAt', to_jsonb(v_session.started_at)),
        'durationMs', coalesce(old_value.value->'durationMs', '0'::jsonb)
      )), '{}'::jsonb)
    into v_responses
    from jsonb_array_elements(v_catalog.final_questions) with ordinality current_item(value, ordinality)
    join lateral (
      select old_item.value, old_item.ordinality
        from jsonb_array_elements(v_session.question_order) with ordinality old_item(value, ordinality)
       where coalesce(old_item.value->>'id', old_item.value->>'questionId') =
         coalesce(current_item.value->>'id', current_item.value->>'questionId')
         and coalesce(old_item.value->>'requiredChoices', '') = coalesce(current_item.value->>'requiredChoices', '')
         and coalesce(old_item.value->'choiceIds', (
           select coalesce(jsonb_agg(choice.value->>'id' order by choice.ordinality), '[]'::jsonb)
             from jsonb_array_elements(old_item.value->'choices') with ordinality choice(value, ordinality)
         )) = coalesce(current_item.value->'choiceIds', (
           select coalesce(jsonb_agg(choice.value->>'id' order by choice.ordinality), '[]'::jsonb)
             from jsonb_array_elements(current_item.value->'choices') with ordinality choice(value, ordinality)
         ))
       limit 1
    ) old_question on true
    join lateral (
      select coalesce(
        v_session.responses->((old_question.ordinality - 1)::text),
        v_session.responses->(old_question.value->>'id'),
        v_session.responses->(old_question.value->>'questionId')) as value
    ) old_value on true
   where old_value.value is not null
     and jsonb_typeof(old_value.value->'selected') = 'array'
     and not exists (
       select 1 from jsonb_array_elements(old_value.value->'selected') selected
        where not exists (
       select 1
        where (current_item.value->'choiceIds' ? (selected #>> '{}'))
           or exists (
             select 1 from jsonb_array_elements(current_item.value->'choices') choice
              where choice->>'id' = selected #>> '{}'
           )
        )
     );
  select count(*) into v_response_count from jsonb_object_keys(v_session.responses);
  select count(*) into v_mapped_response_count from jsonb_object_keys(v_responses);
  -- Never silently discard a response when the old and current question
  -- contracts are not provably compatible.
  if v_response_count <> v_mapped_response_count then
    raise exception 'fundamentals draft migration is incompatible: existing answers cannot be mapped safely'
      using errcode = '55000';
  end if;

  v_start_hash := extensions.digest(jsonb_build_object(
    'unitId', p_unit_id, 'contentVersion', p_content_version,
    'catalogHash', encode(v_catalog.content_hash, 'hex'))::text, 'sha256');
  update public.fundamentals_final_sessions
     set content_version = p_content_version,
         catalog_hash = v_catalog.content_hash,
         start_hash = v_start_hash,
         question_order = v_catalog.final_questions,
         responses = v_responses,
         position = least(v_session.position, jsonb_array_length(v_catalog.final_questions) - 1),
         revision = revision + 1
   where user_id = p_user_id and session_id = v_session.session_id;

  -- Carry forward unmodeled progress fields too. The explicit fields below
  -- are the only values rewritten for the current catalog.
  v_old_progress := coalesce(v_current_progress, '{}'::jsonb)
    || coalesce(v_source->'byVersion'->v_old_version, '{}'::jsonb)
    || jsonb_build_object(
    'completedSlideIds', v_completed_slides,
    'completedCheckpointIds', v_completed_checkpoints,
    'contentVersion', p_content_version,
    'furthestPlanPosition', v_plan_count,
    'resumeStage', 'final', 'resumeStepId', null,
    'activeFinalSessionId', v_session.session_id::text,
    'passedFinalSessionId', null, 'passedAt', null,
    'revision', coalesce((v_current_progress->>'revision')::bigint, 0) + 1
  );
  v_source := jsonb_set(v_source, array['byVersion', p_content_version], v_old_progress, true);
  if exists (
    select 1 from public.fundamentals_final_sessions
     where user_id = p_user_id and unit_id = p_unit_id
       and content_version = v_session.content_version and state = 'submitted'
  ) then
    v_source := jsonb_set(
      v_source, array['byVersion', v_session.content_version, 'activeFinalSessionId'],
      'null'::jsonb, true
    );
  else
    v_source := jsonb_set(v_source, array['byVersion'], (v_source->'byVersion') - v_session.content_version, true);
    v_source := jsonb_set(v_source, '{sourceVersions}',
      (select coalesce(jsonb_agg(value order by value), '[]'::jsonb)
         from jsonb_array_elements_text(coalesce(v_source->'sourceVersions', '[]'::jsonb)) item(value)
        where value <> v_session.content_version), true);
  end if;
  v_source := jsonb_set(v_source, '{stage}', '"final"'::jsonb, true);
  v_source := jsonb_set(v_source, '{status}', '"active"'::jsonb, true);
  v_candidate.snapshot := jsonb_set(v_candidate.snapshot, '{legacy,sourceSnapshot}', v_source, true);
  v_candidate.snapshot := jsonb_set(v_candidate.snapshot, '{legacy,finalSessions}',
    public.fundamentals_current_candidate_final_sessions(p_user_id, p_unit_id), true);
  update public.fundamentals_progress_current_candidate
     set revision = revision + 1, snapshot = v_candidate.snapshot, updated_at = clock_timestamp()
   where user_id = p_user_id and unit_id = p_unit_id;
end $$;

alter function public.ensure_fundamentals_progress_current_candidate(uuid, text, text, bigint)
  rename to ensure_fundamentals_progress_current_candidate_base;

create function public.ensure_fundamentals_progress_current_candidate(
  p_user_id uuid, p_unit_id text, p_content_version text, p_generation bigint
) returns public.fundamentals_progress_current_candidate
language plpgsql security definer set search_path = public, auth, extensions as $$
declare
  v_row public.fundamentals_progress_current_candidate%rowtype;
begin
  -- All current-candidate paths acquire the unit lock before the candidate
  -- row.  The legacy sync trigger follows the same order; taking the lock in
  -- this wrapper prevents a base-row -> advisory-lock inversion.
  perform pg_advisory_xact_lock(hashtextextended(
    p_user_id::text || ':candidate:unit:' || p_unit_id, 207006));
  select * into v_row from public.ensure_fundamentals_progress_current_candidate_base(
    p_user_id, p_unit_id, p_content_version, p_generation);
  perform public.migrate_fundamentals_final_draft_current_candidate(
    p_user_id, p_unit_id, p_content_version, p_generation);
  select * into v_row from public.fundamentals_progress_current_candidate
   where user_id = p_user_id and unit_id = p_unit_id;
  return v_row;
end $$;

-- Rebind the authenticated entry point after replacing the implementation.
-- Its previous PL/pgSQL body may retain a plan to the renamed base function,
-- which would otherwise bypass draft migration for browser callers.
create or replace function public.ensure_fundamentals_progress_current_candidate_for_current_user(
  p_unit_id text, p_content_version text, p_generation bigint
) returns jsonb
language plpgsql security definer set search_path = public, auth, extensions as $$
declare
  v_user_id uuid := public.require_learning_generation(p_generation);
  v_row public.fundamentals_progress_current_candidate%rowtype;
begin
  perform pg_advisory_xact_lock(hashtextextended(
    v_user_id::text || ':candidate:unit:' || p_unit_id, 207006));
  select * into v_row from public.ensure_fundamentals_progress_current_candidate_base(
    v_user_id, p_unit_id, p_content_version, p_generation);
  perform public.migrate_fundamentals_final_draft_current_candidate(
    v_user_id, p_unit_id, p_content_version, p_generation);
  select * into v_row from public.fundamentals_progress_current_candidate
   where user_id = v_user_id and unit_id = p_unit_id;
  return jsonb_build_object(
    'unitId', v_row.unit_id, 'generation', v_row.generation,
    'revision', v_row.revision, 'snapshot', v_row.snapshot,
    'sourceWatermarks', v_row.source_watermarks
  );
end $$;

revoke all on function public.ensure_fundamentals_progress_current_candidate_base(uuid, text, text, bigint),
  public.ensure_fundamentals_progress_current_candidate(uuid, text, text, bigint),
  public.migrate_fundamentals_final_draft_current_candidate(uuid, text, text, bigint)
  from public, anon, authenticated, service_role;
