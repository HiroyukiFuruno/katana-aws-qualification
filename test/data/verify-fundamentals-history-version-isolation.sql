do $$
declare
  u uuid := '91919191-9191-4191-9191-919191919191';
  unit text := 'fundamentals.history-version-isolation';
  v1 text := 'history-v1';
  v2 text := 'history-v2';
  qid text := 'shared-history-question';
  questions1 jsonb;
  questions2 jsonb;
  plan1 jsonb;
  plan2 jsonb;
  selected1 jsonb;
  selected2 jsonb;
begin
  questions1 := (select jsonb_agg(jsonb_build_object(
    'position', i, 'questionId', 'history-final-' || (i + 1), 'revision', 1,
    'sourceVersion', v1, 'category', 'history', 'selectionPolarity', 'correct',
    'requiredChoices', 1, 'choiceIds', jsonb_build_array('a', 'b'),
    'correctChoiceIds', jsonb_build_array('a')
  ) order by i) from generate_series(0, 11) i);
  questions2 := (select jsonb_agg(jsonb_build_object(
    'position', i, 'questionId', 'history-final-' || (i + 1), 'revision', 1,
    'sourceVersion', v2, 'category', 'history', 'selectionPolarity', 'correct',
    'requiredChoices', 1, 'choiceIds', jsonb_build_array('a', 'b'),
    'correctChoiceIds', jsonb_build_array('a')
  ) order by i) from generate_series(0, 11) i);
  plan1 := jsonb_build_array(jsonb_build_object(
    'position', 1, 'kind', 'checkpoint', 'id', 'shared-checkpoint', 'required', true,
    'question', jsonb_build_object(
      'questionId', qid, 'revision', 1, 'sourceVersion', v1, 'category', 'history',
      'selectionPolarity', 'correct', 'requiredChoices', 1,
      'choiceIds', jsonb_build_array('a', 'b'), 'correctChoiceIds', jsonb_build_array('a')
    )
  ));
  plan2 := jsonb_build_array(jsonb_build_object(
    'position', 1, 'kind', 'checkpoint', 'id', 'shared-checkpoint', 'required', true,
    'question', jsonb_build_object(
      'questionId', qid, 'revision', 1, 'sourceVersion', v2, 'category', 'history',
      'selectionPolarity', 'correct', 'requiredChoices', 1,
      'choiceIds', jsonb_build_array('a', 'b'), 'correctChoiceIds', jsonb_build_array('a')
    )
  ));
  insert into auth.users(id, email) values (u, 'history-version@example.test');
  insert into public.learning_state(user_id) values (u);
  insert into public.published_fundamentals_catalogs(unit_id, content_version, content_hash, plan, final_questions)
  values
    (unit, v1, extensions.digest('history-v1', 'sha256'), plan1, questions1),
    (unit, v2, extensions.digest('history-v2', 'sha256'), plan2, questions2);
  perform set_config('request.jwt.claim.role', 'service_role', false);
  execute 'drop table public.fundamentals_unit_progress';
  perform public.install_fundamentals_current_candidate_retired_rpc_wrappers();
  perform public.ensure_fundamentals_progress_current_candidate(u, unit, v1, 0);
  perform public.ensure_fundamentals_progress_current_candidate(u, unit, v2, 0);
  update public.fundamentals_progress_current_candidate
     set snapshot = jsonb_set(snapshot, '{answers,checkpoints}', '{"shared-history-question":["new"]}'::jsonb, true)
   where user_id = u and unit_id = unit;
  insert into public.learning_events(
    user_id, event_id, payload_hash, schema_version, certification_id, question_id,
    question_revision, source_version, category, mode, answered_at, selected, correct,
    is_correct, duration_ms, attempt_number, prior_incorrect_count, reward, learning_context,
    selection_polarity, required_choices
  ) values
    (u, '91919191-9191-4191-9191-919191919101', extensions.digest('history-old-event', 'sha256'),
     1, 'fundamentals', qid, 1, v1, 'history', 'study', '2026-12-01T00:00:00Z', '["old"]', '["a"]',
     false, 10, 1, 0, 0, jsonb_build_object('kind', 'lesson-checkpoint', 'unitId', unit, 'contentVersion', v1), 'correct', 1),
    (u, '91919191-9191-4191-9191-919191919102', extensions.digest('history-new-event', 'sha256'),
     1, 'fundamentals', qid, 1, v2, 'history', 'study', '2026-12-02T00:00:00Z', '["new"]', '["a"]',
     false, 10, 2, 1, 0, jsonb_build_object('kind', 'lesson-checkpoint', 'unitId', unit, 'contentVersion', v2), 'correct', 1);
  perform set_config('request.jwt.claim.role', 'authenticated', false);
  perform set_config('request.jwt.claim.sub', u::text, false);
  select public.load_fundamentals_checkpoint_selection_current_candidate(
    unit, v1, qid, 1, v1, 0
  ) into selected1;
  select public.load_fundamentals_checkpoint_selection_current_candidate(
    unit, v2, qid, 1, v2, 0
  ) into selected2;
  if selected1 <> '["old"]'::jsonb or selected2 <> '["new"]'::jsonb then
    raise exception 'history versions were mixed: v1=% v2=%', selected1, selected2;
  end if;
end $$;

do $$
declare
  u uuid := '91919191-9191-4191-9191-919191919191';
  unit text := 'fundamentals.history-version-only';
  v1 text := 'history-only-v1';
  v2 text := 'history-only-v2';
  questions jsonb;
  plan jsonb;
  selected jsonb;
begin
  select jsonb_agg(jsonb_build_object(
    'position', i, 'questionId', 'history-only-final-' || (i + 1), 'revision', 1,
    'sourceVersion', v1, 'category', 'history', 'selectionPolarity', 'correct',
    'requiredChoices', 1, 'choiceIds', jsonb_build_array('a', 'b'),
    'correctChoiceIds', jsonb_build_array('a')
  ) order by i) into questions from generate_series(0, 11) i;
  plan := jsonb_build_array(jsonb_build_object(
    'position', 1, 'kind', 'checkpoint', 'id', 'only-checkpoint', 'required', true,
    'question', jsonb_build_object(
      'questionId', 'only-question', 'revision', 1, 'sourceVersion', v1,
      'category', 'history', 'selectionPolarity', 'correct', 'requiredChoices', 1,
      'choiceIds', jsonb_build_array('a', 'b'), 'correctChoiceIds', jsonb_build_array('a')
    )
  ));
  insert into public.published_fundamentals_catalogs(unit_id, content_version, content_hash, plan, final_questions)
  values
    (unit, v1, extensions.digest('history-only-v1', 'sha256'), plan, questions),
    (unit, v2, extensions.digest('history-only-v2', 'sha256'),
     jsonb_set(plan, '{0,question,sourceVersion}', to_jsonb(v2), true), questions);
  perform set_config('request.jwt.claim.role', 'service_role', false);
  perform public.ensure_fundamentals_progress_current_candidate(u, unit, v1, 0);
  update public.fundamentals_progress_current_candidate
     set snapshot = jsonb_set(snapshot, '{answers,checkpoints}', '{"only-question":["old-only"]}'::jsonb, true)
   where user_id = u and unit_id = unit;
  perform set_config('request.jwt.claim.role', 'authenticated', false);
  perform set_config('request.jwt.claim.sub', u::text, false);
  select public.load_fundamentals_checkpoint_selection_current_candidate(
    unit, v2, 'only-question', 1, v2, 0
  ) into selected;
  if selected is not null then
    raise exception 'history-only old answer leaked into new version: %', selected;
  end if;
end $$;
