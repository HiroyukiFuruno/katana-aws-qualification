do $$
declare
  u uuid := '90909090-9090-4090-9090-909090909090';
  unit text := 'fundamentals.attempt-watermark';
  ver text := 'attempt-v1';
  checkpoint text := 'attempt-checkpoint';
  checkpoint_q text := 'attempt-checkpoint-question';
  questions jsonb;
  plan jsonb;
  checkpoint_ref jsonb;
  checkpoint_context jsonb;
  final_context jsonb;
begin
  questions := (select jsonb_agg(jsonb_build_object(
    'position', i, 'questionId', 'attempt-final-' || (i + 1),
    'revision', 1, 'sourceVersion', ver, 'category', 'attempts',
    'selectionPolarity', 'correct', 'requiredChoices', 1,
    'choiceIds', jsonb_build_array('a', 'b'), 'correctChoiceIds', jsonb_build_array('a')
  ) order by i) from generate_series(0, 11) i);
  checkpoint_ref := jsonb_build_object(
    'questionId', checkpoint_q, 'revision', 1, 'sourceVersion', ver
  );
  plan := jsonb_build_array(jsonb_build_object(
    'position', 1, 'kind', 'checkpoint', 'id', checkpoint, 'required', true,
    'question', checkpoint_ref || jsonb_build_object(
      'category', 'attempts', 'selectionPolarity', 'correct', 'requiredChoices', 1,
      'choiceIds', jsonb_build_array('a', 'b'), 'correctChoiceIds', jsonb_build_array('a'),
      'explanationRef', 'checkpoint:' || checkpoint_q
    )
  ));
  insert into auth.users(id, email) values (u, 'attempt-watermark@example.test');
  insert into public.learning_state(user_id) values (u);
  insert into public.published_fundamentals_catalogs(
    unit_id, content_version, content_hash, plan, final_questions
  ) values (unit, ver, extensions.digest('attempt-watermark-catalog', 'sha256'), plan, questions);
  checkpoint_context := jsonb_build_object('kind', 'lesson-checkpoint', 'unitId', unit, 'contentVersion', ver);
  final_context := jsonb_build_object(
    'kind', 'lesson-final', 'unitId', unit, 'contentVersion', ver,
    'sessionId', '90909090-9090-4090-9090-909090909010'
  );
  insert into public.fundamentals_final_sessions(
    user_id, session_id, unit_id, content_version, catalog_hash, start_hash,
    question_order, responses, position, state, score, required_score, passed,
    started_at, submitted_at, submitted_received_at, submission_hash, revision
  ) values (
    u, '90909090-9090-4090-9090-909090909010', unit, ver,
    extensions.digest('attempt-watermark-catalog', 'sha256'),
    extensions.digest('existing-final-start', 'sha256'), questions, '{}'::jsonb, 11,
    'submitted', 11, 10, true, '2026-12-05T23:59:00Z', '2026-12-05T23:59:30Z',
    '2026-12-05T23:59:31Z', extensions.digest('existing-final-submission', 'sha256'), 1
  );
  insert into public.learning_events(
    user_id, event_id, payload_hash, schema_version, certification_id, question_id,
    question_revision, source_version, category, mode, answered_at, selected, correct,
    is_correct, duration_ms, attempt_number, prior_incorrect_count, reward,
    fundamentals_session_id, learning_context, selection_polarity, required_choices
  ) values (
    u, '90909090-9090-4090-9090-909090909001', extensions.digest('existing-checkpoint', 'sha256'),
    1, 'fundamentals', checkpoint_q, 1, ver, 'attempts', 'study', '2026-12-05T23:58:00Z',
    '["b"]', '["a"]', false, 100, 1, 0, 0, null, checkpoint_context, 'correct', 1
  ), (
    u, '90909090-9090-4090-9090-909090909013', extensions.digest('existing-final', 'sha256'),
    1, 'fundamentals', 'attempt-final-1', 1, ver, 'attempts', 'study', '2026-12-05T23:58:30Z',
    '["b"]', '["a"]', false, 100, 1, 0, 0,
    '90909090-9090-4090-9090-909090909010', final_context, 'correct', 1
  );
  insert into public.migration_manifests(
    user_id, manifest_id, source_name, source_schema_version, source_fingerprint, declared_rows
  ) values
    (u, '90909090-9090-4090-9090-909090909020', 'fundamentals-progress-local-storage', 1, repeat('a', 64), 1),
    (u, '90909090-9090-4090-9090-909090909021', 'fundamentals-progress-local-storage', 1, repeat('b', 64), 1);
end $$;

do $$
declare
  u uuid := '90909090-9090-4090-9090-909090909090';
  unit text := 'fundamentals.attempt-watermark';
  ver text := 'attempt-v1';
  checkpoint text := 'attempt-checkpoint';
  checkpoint_ref jsonb := jsonb_build_object(
    'questionId', 'attempt-checkpoint-question', 'revision', 1, 'sourceVersion', 'attempt-v1'
  );
  questions jsonb;
  question_order jsonb;
  responses jsonb;
  event_ids jsonb;
  payload jsonb;
  attempt integer;
  prior integer;
begin
  select jsonb_agg(jsonb_build_object(
    'position', i, 'questionId', 'attempt-final-' || (i + 1),
    'revision', 1, 'sourceVersion', ver, 'category', 'attempts',
    'selectionPolarity', 'correct', 'requiredChoices', 1,
    'choiceIds', jsonb_build_array('a', 'b'), 'correctChoiceIds', jsonb_build_array('a')
  ) order by i) into questions from generate_series(0, 11) i;
  select jsonb_agg(jsonb_build_object(
    'position', i, 'questionId', 'attempt-final-' || (i + 1),
    'revision', 1, 'sourceVersion', ver
  ) order by i) into question_order from generate_series(0, 11) i;
  select jsonb_object_agg(i::text, jsonb_build_object(
    'questionRef', jsonb_build_object(
      'questionId', 'attempt-final-' || (i + 1), 'revision', 1, 'sourceVersion', ver
    ),
    'selected', case when i = 0 then '["b"]'::jsonb else '["a"]'::jsonb end,
    'selectedAt', '2026-12-06T00:01:00Z', 'durationMs', 120
  )) into responses from generate_series(0, 11) i;
  select jsonb_agg((case when i = 0 then '90909090-9090-4090-9090-909090909014'
    else '90909090-9090-4090-9090-90909090' || lpad((16 + i)::text, 4, '0') end)::uuid order by i)
    into event_ids from generate_series(0, 11) i;
  payload := jsonb_build_object(
    'unitId', unit, 'contentVersion', ver, 'completedSlideIds', '[]'::jsonb,
    'completedCheckpointIds', jsonb_build_array(checkpoint), 'furthestPlanPosition', 1,
    'resumeStage', 'final', 'resumeStepId', null,
    'checkpointReceipts', jsonb_build_array(jsonb_build_object(
      'stepId', checkpoint, 'receiptId', '90909090-9090-4090-9090-909090909002',
      'questionRef', checkpoint_ref, 'selected', '["b"]'::jsonb,
      'answeredAt', '2026-12-06T00:00:00Z', 'durationMs', 100
    )), 'activeFinal', null,
    'submittedFinals', jsonb_build_array(jsonb_build_object(
      'sessionId', '90909090-9090-4090-9090-909090909011',
      'startedAt', '2026-12-06T00:00:10Z', 'questionOrder', question_order,
      'responses', responses, 'submittedAt', '2026-12-06T00:02:00Z', 'eventIds', event_ids
    ))
  );
  perform set_config('request.jwt.claim.role', 'service_role', false);
  execute 'drop table public.fundamentals_unit_progress';
  perform public.install_fundamentals_current_candidate_retired_rpc_wrappers();
  perform set_config('request.jwt.claim.role', 'authenticated', false);
  perform set_config('request.jwt.claim.sub', u::text, false);
  perform public.import_fundamentals_unit_current_candidate(
    0, '90909090-9090-4090-9090-909090909020', unit || ':' || ver, payload
  );

  select jsonb_object_agg(i::text, jsonb_build_object(
    'questionRef', jsonb_build_object(
      'questionId', 'attempt-final-' || (i + 1), 'revision', 1, 'sourceVersion', ver
    ), 'selected', '["a"]'::jsonb,
    'selectedAt', '2026-12-06T00:03:00Z', 'durationMs', 120
  )) into responses from generate_series(0, 11) i;
  select jsonb_agg((case when i = 0 then '90909090-9090-4090-9090-909090909015'
    else '90909090-9090-4090-9090-90909091' || lpad((16 + i)::text, 4, '0') end)::uuid order by i)
    into event_ids from generate_series(0, 11) i;
  payload := jsonb_set(payload, '{checkpointReceipts,0,receiptId}',
    to_jsonb('90909090-9090-4090-9090-909090909003'::text), true);
  payload := jsonb_set(payload, '{checkpointReceipts,0,selected}', '["a"]'::jsonb, true);
  payload := jsonb_set(payload, '{submittedFinals,0}', jsonb_build_object(
    'sessionId', '90909090-9090-4090-9090-909090909012',
    'startedAt', '2026-12-06T00:03:10Z', 'questionOrder', question_order,
    'responses', responses, 'submittedAt', '2026-12-06T00:05:00Z', 'eventIds', event_ids
  ), true);
  perform public.import_fundamentals_unit_current_candidate(
    0, '90909090-9090-4090-9090-909090909021', unit || ':' || ver, payload
  );

  select attempt_number, prior_incorrect_count into attempt, prior
    from public.learning_events where event_id = '90909090-9090-4090-9090-909090909002';
  if attempt <> 2 or prior <> 1 then raise exception 'wrong checkpoint stats %/%', attempt, prior; end if;
  select attempt_number, prior_incorrect_count into attempt, prior
    from public.learning_events where event_id = '90909090-9090-4090-9090-909090909003';
  if attempt <> 3 or prior <> 2 then raise exception 'correct checkpoint stats %/%', attempt, prior; end if;
  select attempt_number, prior_incorrect_count into attempt, prior
    from public.learning_events where event_id = '90909090-9090-4090-9090-909090909014';
  if attempt <> 2 or prior <> 1 then raise exception 'wrong final stats %/%', attempt, prior; end if;
  select attempt_number, prior_incorrect_count into attempt, prior
    from public.learning_events where event_id = '90909090-9090-4090-9090-909090909015';
  if attempt <> 3 or prior <> 2 then raise exception 'correct final stats %/%', attempt, prior; end if;
end $$;
