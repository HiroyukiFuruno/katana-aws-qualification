import { expect } from 'bun:test';
import { legacyRecordAssets } from '../src/fundamentals/delivery/legacyRecordData';
import { readLessonRecordAsset } from '../src/fundamentals/delivery/recordAsset';
import { readCurrentCandidateSnapshot } from '../src/fundamentals/state/currentCandidateSnapshot';
import { lessonQuestionRef } from '../src/fundamentals/state/grade';
import { readLessonSnapshot } from '../src/fundamentals/state/snapshotCodec';
import { startCandidateDatabase, stopCandidateDatabase } from './current-candidate-integration-shared';
import { psql } from './current-candidate-test-shared';
import {
  failedResponses,
  passedResponses,
  verifyFailedSubmittedHistory,
  verifySubmittedHistory,
} from './pr254-submitted-history-test';
import {
  client,
  finalQuestions,
  plan,
  sql,
  userId,
} from './verify-pr225-historical-legacy-load-fixture';

const migration = '202612050006_fundamentals_progress_current_candidate.sql';
const catalogMigration = '202612060001_fundamentals_catalog_content_quality.sql';
const draftMigration = '202612070001_fundamentals_draft_current_migration.sql';
const questionOrderMigration = '202612070002_fundamentals_final_question_order_reconciliation.sql';
const migrationUnitId = 'fundamentals.pr254-draft-migration';
const failedHistoryUnitId = 'fundamentals.pr254-failed-history';
const oldVersion = 'a'.repeat(64);
const currentVersion = 'c'.repeat(64);
const incompatibleUnitId = 'fundamentals.incompatible';
const incompatibleOldVersion = 'd'.repeat(64);
const incompatibleCurrentVersion = 'e'.repeat(64);
const reorderedPlan = [...plan].reverse();
const reorderedQuestions = [...finalQuestions].reverse();
const legacy = legacyRecordAssets.assets[0];
if (!legacy) throw new Error('Missing historical lesson record fixture.');
const oldAsset = {
  ...legacy,
  contentVersion: oldVersion,
  unit: { ...legacy.unit, id: migrationUnitId },
};
const current = readLessonRecordAsset(
  { ...oldAsset, contentVersion: currentVersion },
  migrationUnitId,
  currentVersion,
);
const responses = passedResponses;

try {
  await startCandidateDatabase([migration, catalogMigration, draftMigration, questionOrderMigration]);
  psql(`
insert into auth.users(id, email) values (${sql(userId)}, 'pr254-draft-migration@example.test');
insert into public.learning_state(user_id) values (${sql(userId)});
insert into public.published_fundamentals_catalogs(unit_id, content_version, content_hash, plan, final_questions)
values
  (${sql(migrationUnitId)}, ${sql(oldVersion)}, extensions.digest('pr254-migration-old', 'sha256'), ${sql(JSON.stringify(plan))}::jsonb, ${sql(JSON.stringify(finalQuestions))}::jsonb),
  (${sql(migrationUnitId)}, ${sql(currentVersion)}, extensions.digest('pr254-migration-current', 'sha256'), ${sql(JSON.stringify(plan))}::jsonb, ${sql(JSON.stringify(finalQuestions))}::jsonb);
insert into public.fundamentals_final_sessions(
  user_id, session_id, unit_id, content_version, catalog_hash, start_hash,
  question_order, responses, position, state, score, required_score, passed,
  started_at, revision
) values (
  ${sql(userId)}, '62626262-6262-4626-8626-626262626262', ${sql(migrationUnitId)}, ${sql(oldVersion)},
  extensions.digest('pr254-migration-old', 'sha256'), extensions.digest('pr254-migration-start', 'sha256'),
  ${sql(JSON.stringify(finalQuestions))}::jsonb, '{}'::jsonb, 5, 'draft', null, 10, null,
  '2026-01-02T00:00:00.000000Z', 2
);
insert into public.fundamentals_final_sessions(
  user_id, session_id, unit_id, content_version, catalog_hash, start_hash,
  question_order, responses, position, state, score, required_score, passed,
  started_at, submitted_at, submitted_received_at, submission_hash, revision
) values (
  ${sql(userId)}, '65656565-6565-4656-8656-656565656565', ${sql(migrationUnitId)}, ${sql(oldVersion)},
  extensions.digest('pr254-migration-old', 'sha256'), extensions.digest('pr254-submitted-start', 'sha256'),
  ${sql(JSON.stringify(finalQuestions))}::jsonb, ${sql(JSON.stringify(responses))}::jsonb, 11,
  'submitted', 12, 10, true, '2026-01-01T00:00:00Z', '2026-01-01T01:00:00Z',
  '2026-01-01T01:00:00Z', extensions.digest('pr254-submitted', 'sha256'), 1
);
insert into public.fundamentals_unit_progress(
  user_id, unit_id, content_version, completed_slide_ids, completed_checkpoint_ids,
  furthest_plan_position, resume_stage, resume_step_id, active_final_session_id,
  passed_final_session_id, passed_at, revision
) values (
  ${sql(userId)}, ${sql(migrationUnitId)}, ${sql(oldVersion)},
  ${sql(JSON.stringify(plan.filter((step) => step.kind === 'slide').map((step) => step.id)))}::jsonb,
  ${sql(JSON.stringify(plan.filter((step) => step.kind === 'checkpoint').map((step) => step.id)))}::jsonb,
  ${plan.length}, 'final', null, '62626262-6262-4626-8626-626262626262',
  '65656565-6565-4656-8656-656565656565', '2026-01-01T01:00:00Z', 7
);
insert into public.published_fundamentals_catalogs(unit_id, content_version, content_hash, plan, final_questions)
values
  (${sql(failedHistoryUnitId)}, ${sql(oldVersion)}, extensions.digest('pr254-failed-old', 'sha256'), ${sql(JSON.stringify(plan))}::jsonb, ${sql(JSON.stringify(finalQuestions))}::jsonb),
  (${sql(failedHistoryUnitId)}, ${sql(currentVersion)}, extensions.digest('pr254-failed-current', 'sha256'), ${sql(JSON.stringify(plan))}::jsonb, ${sql(JSON.stringify(finalQuestions))}::jsonb);
insert into public.fundamentals_final_sessions(
  user_id, session_id, unit_id, content_version, catalog_hash, start_hash, question_order, responses, position, state, score, required_score, passed, started_at, revision
) values (
  ${sql(userId)}, '68686868-6868-4686-8686-686868686868', ${sql(failedHistoryUnitId)}, ${sql(oldVersion)},
  extensions.digest('pr254-failed-old', 'sha256'), extensions.digest('pr254-failed-draft', 'sha256'), ${sql(JSON.stringify(finalQuestions))}::jsonb, ${sql(JSON.stringify(responses))}::jsonb, 5, 'draft', null, 10, null, '2026-01-02T00:00:00Z', 2
);
insert into public.fundamentals_final_sessions(
  user_id, session_id, unit_id, content_version, catalog_hash, start_hash, question_order, responses, position, state, score, required_score, passed, started_at, submitted_at, submitted_received_at, submission_hash, revision
) values (
  ${sql(userId)}, '69696969-6969-4696-8696-696969696969', ${sql(failedHistoryUnitId)}, ${sql(oldVersion)},
  extensions.digest('pr254-failed-old', 'sha256'), extensions.digest('pr254-failed-start', 'sha256'), ${sql(JSON.stringify(finalQuestions))}::jsonb, ${sql(JSON.stringify(failedResponses))}::jsonb, 11, 'submitted', 8, 10, false, '2026-01-01T00:00:00Z', '2026-01-01T01:00:00Z', '2026-01-01T01:00:00Z', extensions.digest('pr254-failed-submitted', 'sha256'), 1
);
insert into public.fundamentals_unit_progress(user_id, unit_id, content_version, completed_slide_ids, completed_checkpoint_ids, furthest_plan_position, resume_stage, resume_step_id, active_final_session_id, passed_final_session_id, passed_at, revision)
values (${sql(userId)}, ${sql(failedHistoryUnitId)}, ${sql(oldVersion)}, ${sql(JSON.stringify(plan.filter((step) => step.kind === 'slide').map((step) => step.id)))}::jsonb, ${sql(JSON.stringify(plan.filter((step) => step.kind === 'checkpoint').map((step) => step.id)))}::jsonb, ${plan.length}, 'final', null, '68686868-6868-4686-8686-686868686868', null, null, 7);
select set_config('request.jwt.claims', ${sql(JSON.stringify({ sub: userId, role: 'authenticated' }))}, false);
update public.fundamentals_final_sessions
   set responses = ${sql(JSON.stringify(responses))}::jsonb, position = 5
 where session_id = '62626262-6262-4626-8626-626262626262';
update public.fundamentals_progress_current_candidate
   set snapshot = jsonb_set(
     snapshot,
     array['legacy', 'sourceSnapshot', 'byVersion', ${sql(oldVersion)}, 'customMarker'],
     '"preserve-me"'::jsonb,
     true
   )
 where user_id = ${sql(userId)} and unit_id = ${sql(migrationUnitId)};
do $$
begin
  if not exists (
    select 1
      from public.fundamentals_progress_current_candidate
     where user_id = ${sql(userId)}
       and unit_id = ${sql(migrationUnitId)}
       and snapshot #>> array['legacy', 'sourceSnapshot', 'byVersion', ${sql(oldVersion)}, 'customMarker'] = 'preserve-me'
  ) then
    raise exception 'unmodeled progress fixture was not seeded';
  end if;
end $$;
insert into public.published_fundamentals_catalogs(unit_id, content_version, content_hash, plan, final_questions)
values
  (${sql(incompatibleUnitId)}, ${sql(incompatibleOldVersion)}, extensions.digest('pr254-incompatible-old', 'sha256'), ${sql(JSON.stringify(plan))}::jsonb, ${sql(JSON.stringify(finalQuestions))}::jsonb),
  (${sql(incompatibleUnitId)}, ${sql(incompatibleCurrentVersion)}, extensions.digest('pr254-incompatible-current', 'sha256'), ${sql(JSON.stringify(reorderedPlan))}::jsonb, ${sql(JSON.stringify(reorderedQuestions.map((question, position) => (position === 0 ? { ...question, correctChoiceIds: ['B'] } : question))))}::jsonb);
insert into public.fundamentals_final_sessions(
  user_id, session_id, unit_id, content_version, catalog_hash, start_hash,
  question_order, responses, position, state, score, required_score, passed,
  started_at, revision
) values (
  ${sql(userId)}, '64646464-6464-4646-8646-646464646464', ${sql(incompatibleUnitId)}, ${sql(incompatibleOldVersion)},
  extensions.digest('pr254-incompatible-old', 'sha256'), extensions.digest('pr254-incompatible-start', 'sha256'),
  ${sql(JSON.stringify(finalQuestions))}::jsonb, ${sql(JSON.stringify(responses))}::jsonb, 4, 'draft', null,
  10, null, '2026-01-03T00:00:00.000000Z', 2
);
`);
  await client.rpc('initialize_learning_state', {});
  const oldRaw = await client.rpc<unknown>('load_fundamentals_snapshot', {
    p_unit_id: migrationUnitId,
    p_content_version: oldVersion,
    p_expected_generation: 0,
  });
  const oldSnapshot = readLessonSnapshot(oldRaw, oldAsset);
  expect(
    Object.keys(oldSnapshot.sessions.find((session) => session.state === 'draft')?.responses ?? {}),
  ).toHaveLength(12);
  psql(
    'drop table public.fundamentals_unit_progress; select public.install_fundamentals_current_candidate_retired_rpc_wrappers();',
  );
  await client.rpc('ensure_fundamentals_progress_current_candidate_for_current_user', {
    p_unit_id: current.unit.id,
    p_content_version: current.contentVersion,
    p_generation: 0,
  });
  await verifySubmittedHistory(migrationUnitId, oldVersion, currentVersion);
  await client.rpc('ensure_fundamentals_progress_current_candidate_for_current_user', {
    p_unit_id: failedHistoryUnitId,
    p_content_version: currentVersion,
    p_generation: 0,
  });
  await verifyFailedSubmittedHistory(failedHistoryUnitId, oldVersion, currentVersion);
  psql(`
do $$
begin
  if not exists (
    select 1
      from public.fundamentals_progress_current_candidate
     where user_id = ${sql(userId)}
       and unit_id = ${sql(migrationUnitId)}
       and snapshot #>> array['legacy', 'sourceSnapshot', 'byVersion', ${sql(currentVersion)}, 'customMarker'] = 'preserve-me'
  ) then
    raise exception 'unmodeled progress fields were not preserved';
  end if;
end $$;
`);
  const loaded = await client.rpc<unknown>('load_fundamentals_progress_current_candidate', {
    p_expected_generation: 0,
  });
  const snapshot = readCurrentCandidateSnapshot(loaded, current);
  if (!snapshot) throw new Error('Migrated current-candidate snapshot is missing.');
  expect(snapshot.contentVersion).toBe(currentVersion);
  expect(snapshot.progress.activeFinalSessionId).toBe('62626262-6262-4626-8626-626262626262');
  expect(snapshot.progress.furthestPlanPosition).toBe(
    current.steps.filter((step) => step.kind !== 'final').length,
  );
  expect(snapshot.sessions).toHaveLength(1);
  expect(snapshot.sessions[0]).toMatchObject({
    sessionId: '62626262-6262-4626-8626-626262626262',
    state: 'draft',
    position: 5,
  });
  expect(Object.keys(snapshot.sessions[0]?.responses ?? {})).toHaveLength(12);

  const draft = snapshot.sessions[0];
  if (!draft) throw new Error('Migrated draft session is missing.');
  const first = current.finalQuestions[0];
  if (!first) throw new Error('Current final question is missing.');
  const saved = await client.rpc<unknown>('save_fundamentals_final_response_current_candidate', {
    p_session_id: draft.sessionId,
    p_expected_revision: draft.revision,
    p_position: 0,
    p_question_ref: lessonQuestionRef(first),
    p_selected: first.correct,
    p_expected_generation: 0,
    p_receipt_id: '63636363-6363-4636-8636-636363636363',
    p_duration_ms: 20,
    p_cursor_position: 5,
  });
  const afterSave = readCurrentCandidateSnapshot(saved, current);
  if (!afterSave?.sessions[0]) throw new Error('Migrated response save omitted the draft.');
  const finalized = await client.rpc<unknown>('finalize_fundamentals_final_current_candidate', {
    p_session_id: draft.sessionId,
    p_expected_revision: afterSave.sessions[0].revision,
    p_expected_generation: 0,
  });
  const result = readCurrentCandidateSnapshot(finalized, current);
  expect(result?.sessions[0]).toMatchObject({ state: 'submitted', score: 12, passed: true });
  let incompatibleError = '';
  try {
    await client.rpc('ensure_fundamentals_progress_current_candidate_for_current_user', {
      p_unit_id: incompatibleUnitId,
      p_content_version: incompatibleCurrentVersion,
      p_generation: 0,
    });
  } catch (error) {
    incompatibleError = String(error);
  }
  expect(incompatibleError).toContain('fundamentals draft migration is incompatible');
  const incompatibleOld = await client.rpc<Record<string, unknown>>('load_fundamentals_snapshot', {
    p_unit_id: incompatibleUnitId,
    p_content_version: incompatibleOldVersion,
    p_expected_generation: 0,
  });
  expect(incompatibleOld.contentVersion).toBe(incompatibleOldVersion);
  expect(
    Object.keys(
      (incompatibleOld.sessions as Array<{ responses: Record<string, unknown> }>)[0]?.responses ?? {},
    ),
  ).toHaveLength(12);
  console.log(
    'PR254 unfinished member draft migrated to current catalog with answers, cursor, and grading preserved',
  );
} finally {
  stopCandidateDatabase();
}
