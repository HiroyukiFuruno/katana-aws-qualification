import {
  asset,
  checkpoint,
  checkpointStep,
  completedCheckpointIds,
  completedSlideIds,
  currentVersion,
  draftSessionId,
  finalQuestions,
  otherUserId,
  plan,
  sql,
  userId,
} from './verify-pr225-historical-legacy-load-fixture';

export const setup = `
insert into auth.users(id, email) values (${sql(userId)}, 'pr225-historical-load@example.test');
insert into public.learning_state(user_id) values (${sql(userId)});
insert into auth.users(id, email) values (${sql(otherUserId)}, 'pr225-historical-other@example.test');
insert into public.learning_state(user_id) values (${sql(otherUserId)});
insert into public.published_fundamentals_catalogs(unit_id, content_version, content_hash, plan, final_questions)
values (${sql(asset.unit.id)}, ${sql(asset.contentVersion)}, extensions.digest('pr225-historical-load', 'sha256'),
  ${sql(JSON.stringify(plan))}::jsonb, ${sql(JSON.stringify(finalQuestions))}::jsonb)
on conflict (unit_id, content_version) do nothing;
insert into public.published_fundamentals_catalogs(unit_id, content_version, content_hash, plan, final_questions)
values (${sql(asset.unit.id)}, ${sql(currentVersion)}, extensions.digest('pr225-historical-current-version', 'sha256'),
  ${sql(JSON.stringify(plan))}::jsonb, ${sql(JSON.stringify(finalQuestions))}::jsonb)
on conflict (unit_id, content_version) do nothing;
insert into public.fundamentals_final_sessions(
  user_id, session_id, unit_id, content_version, catalog_hash, start_hash,
  question_order, responses, position, state, score, required_score, passed,
  started_at, revision
) values (
  ${sql(userId)}, ${sql(draftSessionId)}, ${sql(asset.unit.id)}, ${sql(asset.contentVersion)},
  extensions.digest('pr225-historical-load', 'sha256'), extensions.digest('pr225-historical-start', 'sha256'),
  ${sql(JSON.stringify(finalQuestions))}::jsonb, '{}'::jsonb, 0, 'draft', null,
  ${asset.finalPolicy.passCorrect}, null, '2026-01-02T00:00:00.000000Z', 2
);
insert into public.fundamentals_unit_progress(
  user_id, unit_id, content_version, completed_slide_ids, completed_checkpoint_ids,
  furthest_plan_position, resume_stage, resume_step_id, active_final_session_id,
  passed_final_session_id, passed_at, revision
) values (
  ${sql(userId)}, ${sql(asset.unit.id)}, ${sql(asset.contentVersion)},
  ${sql(JSON.stringify(completedSlideIds))}::jsonb, ${sql(JSON.stringify(completedCheckpointIds))}::jsonb,
  ${plan.length}, 'final', null, ${sql(draftSessionId)}, null, null, 7
);
insert into public.learning_events(
  user_id, event_id, payload_hash, schema_version, certification_id, question_id,
  question_revision, source_version, category, mode, answered_at, selected,
  correct, is_correct, duration_ms, attempt_number, prior_incorrect_count,
  review_correct, reward, fundamentals_session_id, learning_context,
  selection_polarity, required_choices
) values (
  ${sql(userId)}, '63636363-6363-4636-8636-636363636363', extensions.digest('pr225-historical-checkpoint', 'sha256'),
  1, 'fundamentals', ${sql(checkpoint.id)}, ${checkpoint.revision}, ${sql(checkpoint.version)},
  ${sql(checkpoint.category)}, 'study', '2026-01-01T00:00:00.123456Z', ${sql(JSON.stringify(checkpoint.correct))}::jsonb,
  ${sql(JSON.stringify(checkpoint.correct))}::jsonb, true, 1000, 1, 0, null, 1, null,
  jsonb_build_object('kind','lesson-checkpoint','unitId',${sql(asset.unit.id)},'contentVersion',${sql(asset.contentVersion)},'stepId',${sql(checkpointStep.id)},'position',${plan.findIndex((step) => step.id === checkpointStep.id)}),
  ${sql(checkpoint.selectionPolarity)}, ${checkpoint.requiredChoices}
);
select set_config('request.jwt.claims', ${sql(JSON.stringify({ sub: userId, role: 'authenticated' }))}, false);
`;
