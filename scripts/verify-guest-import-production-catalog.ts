import { strict as assert } from 'node:assert';
import {
  assertFinalQuestionOrder,
  assertFinalResponseAndCursor,
} from './verify-guest-import-production-catalog-assertions.ts';
import {
  asset,
  client,
  completeGuestLesson,
  contentVersion,
  createSession,
  importSource,
  initialGuestLesson,
  lessonQuestionRef,
  migration,
  psql,
  saveGuestLessonResponse,
  snapshot,
  startCandidateDatabase,
  startGuestLessonFinal,
  stopCandidateDatabase,
  unitId,
} from './verify-guest-import-production-catalog-fixture.ts';
import { retryGuestImport } from './verify-guest-import-production-catalog-retry.ts';

const failures: string[] = [];
const check = (label: string, operation: () => void) => {
  try {
    operation();
  } catch (error) {
    failures.push(`${label}: ${String(error)}`);
  }
};
try {
  await startCandidateDatabase([migration, '202612060001_fundamentals_catalog_content_quality.sql']);
  const existing = await createSession('guest-existing-history-regression');
  const existingClient = client(existing.user.id);
  await existingClient.rpc('initialize_learning_state', {});
  await existingClient.rpc('ensure_fundamentals_progress_current_candidate_for_current_user', {
    p_unit_id: unitId,
    p_content_version: contentVersion,
    p_generation: 0,
  });
  await existingClient.rpc('record_fundamentals_step_current_candidate', {
    p_unit_id: unitId,
    p_content_version: contentVersion,
    p_kind: 'slide',
    p_step_id: asset.steps[0].id,
    p_selected: null,
    p_expected_revision: 0,
    p_expected_generation: 0,
    p_receipt_id: 'a1000000-0000-4000-8000-000000000001',
    p_duration_ms: 10,
  });
  psql(
    'drop table public.fundamentals_unit_progress; select public.install_fundamentals_current_candidate_retired_rpc_wrappers();',
  );
  const before = await snapshot(existing.user.id);
  check('existing history setup', () =>
    assert.deepEqual(before.progress.completedSlideIds, [asset.steps[0].id]),
  );
  const blank = initialGuestLesson(asset);
  const importedBlank = await importSource(existing.user.id, blank);
  const afterBlank = await snapshot(existing.user.id);
  check('existing history plus untouched guest import', () => {
    assert.equal(importedBlank.result.removed, true);
    assert.ok(afterBlank.progress.completedSlideIds.includes(asset.steps[0].id));
    assert.ok(afterBlank.progress.furthestPlanPosition >= before.progress.furthestPlanPosition);
  });
  const draftMember = await createSession('guest-active-final-regression');
  const draftBase = completeGuestLesson();
  const draftStarted = startGuestLessonFinal(
    draftBase,
    asset,
    'c2000000-0000-4000-8000-000000000001',
    '2026-01-03T00:10:00Z',
  );
  if (!draftStarted.activeFinal) throw new Error('draft final was not created');
  const draftSource = saveGuestLessonResponse(
    draftStarted,
    asset,
    draftStarted.activeFinal.sessionId,
    1,
    {
      questionRef: lessonQuestionRef(asset.finalQuestions[1]),
      selected: asset.finalQuestions[1].correct,
      selectedAt: '2026-01-03T00:10:01Z',
      durationMs: 120,
    },
    3,
  );
  if (!draftSource.activeFinal) throw new Error('draft final disappeared before import');
  const draftSessionId = draftSource.activeFinal.sessionId;
  let importedDraft: Awaited<ReturnType<typeof importSource>> | undefined;
  let draftImportError: unknown;
  try {
    importedDraft = await importSource(draftMember.user.id, draftSource);
  } catch (error) {
    draftImportError = error;
    failures.push(`active final import client verification: ${String(error)}`);
  }
  const afterDraft = await snapshot(draftMember.user.id);
  check('active final draft reload', () => {
    assert.equal(draftImportError, undefined);
    assert.ok(importedDraft);
    assert.equal(importedDraft?.result.removed, true);
    assert.equal(afterDraft.progress.activeFinalSessionId, draftSessionId);
    assert.equal(afterDraft.sessions.length, 1);
    assert.equal(afterDraft.sessions[0].state, 'draft');
    assert.equal(afterDraft.sessions[0].position, 3);
    assert.deepEqual(afterDraft.sessions[0].responses['1'].selected, asset.finalQuestions[1].correct);
  });
  check('active final question order identity', () => {
    assertFinalQuestionOrder(draftMember.user.id, draftSessionId, draftSource.activeFinal.questionOrder);
  });
  check('active final response and cursor persistence', () => {
    assertFinalResponseAndCursor(draftMember.user.id, draftSessionId, asset.finalQuestions[1].correct);
  });
  if (importedDraft) {
    try {
      await retryGuestImport(draftMember.user.id, draftSessionId, importedDraft);
    } catch (error) {
      failures.push(`same receipt resend and idempotency: ${String(error)}`);
    }
  } else {
    failures.push('same receipt resend and idempotency: skipped because initial import failed');
  }
  if (failures.length > 0) {
    console.error(JSON.stringify({ status: 'failed', failures }, null, 2));
    process.exitCode = 1;
  } else {
    console.log('guest import production-catalog regression passed');
  }
} finally {
  stopCandidateDatabase();
}
