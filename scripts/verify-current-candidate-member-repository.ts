import { createMemberDashboard } from '../src/dashboard/memberRepository';
import { createCurrentCandidateMemberLessonRepository } from '../src/fundamentals/state/currentCandidateMemberRepository';
import {
  asset,
  passedSessionId,
  sessionId,
  setupSql,
  unitId,
  userId,
  version,
} from './current-candidate-member-fixture';
import { createCandidateRpcClient, psql } from './current-candidate-test-shared';

psql(setupSql);
const client = createCandidateRpcClient();
const repository = createCurrentCandidateMemberLessonRepository({ client, isCurrent: () => true });
await repository.initialize();
psql(
  "delete from public.fundamentals_progress_current_candidate where user_id = '97979797-9797-4979-8979-979797979797' and unit_id = 'fundamentals.current-member-candidate';",
);
const recoveredCandidate = await repository.load(asset);
if (!recoveredCandidate.progress.completedCheckpointIds.includes('candidate-member-checkpoint'))
  throw new Error('new candidate seed lost the legacy checkpoint');
const resolvedDraft = await repository.resolveDraft(unitId);
if (resolvedDraft.status !== 'ready' || resolvedDraft.candidates[0]?.sessionId !== sessionId)
  throw new Error('candidate resolver did not retain the existing draft after seed');
const afterSlide = await repository.recordStep(asset, {
  stepId: 'candidate-member-slide',
  expectedRevision: recoveredCandidate.progress.revision,
  receiptId: 'b1b1b1b1-b1b1-41b1-81b1-b1b1b1b1b101',
  durationMs: 10,
});
await repository.startFinal(asset, {
  sessionId,
  expectedRevision: afterSlide.progress.revision,
});
psql(
  "delete from public.fundamentals_progress_current_candidate where user_id = '97979797-9797-4979-8979-979797979797' and unit_id = 'fundamentals.current-member-candidate';",
);
psql('drop table public.fundamentals_unit_progress;');
psql(
  "delete from public.fundamentals_progress_current_candidate where user_id = '97979797-9797-4979-8979-979797979797' and unit_id = 'fundamentals.current-member-candidate';",
);
const recoveredAfterRetirement = await repository.load(asset);
if (!recoveredAfterRetirement.progress.completedCheckpointIds.includes('candidate-member-checkpoint'))
  throw new Error('retired progress recovery lost the checkpoint when candidate row was missing');
const checkpointAfterRetirement = await repository.recordStep(asset, {
  stepId: 'candidate-member-checkpoint',
  expectedRevision: 0,
  receiptId: 'c1c1c1c1-c1c1-41c1-81c1-c1c1c1c1c101',
  selected: ['b'],
  durationMs: 10,
});
if (checkpointAfterRetirement.checkpointResult?.isCorrect)
  throw new Error('retired checkpoint unexpectedly graded the first answer as correct');
const retriedCheckpoint = await repository.recordStep(asset, {
  stepId: 'candidate-member-checkpoint',
  expectedRevision: checkpointAfterRetirement.progress.revision,
  receiptId: 'c2c2c2c2-c2c2-42c2-82c2-c2c2c2c2c202',
  selected: ['a'],
  durationMs: 10,
});
if (!retriedCheckpoint.checkpointResult?.isCorrect)
  throw new Error('retired checkpoint did not return the retry grading result');
psql(
  `do $$ declare first_event record; retry_event record; begin
    select * into first_event from public.learning_events
     where user_id = '${userId}' and event_id = 'c1c1c1c1-c1c1-41c1-81c1-c1c1c1c1c101';
    select * into retry_event from public.learning_events
     where user_id = '${userId}' and event_id = 'c2c2c2c2-c2c2-42c2-82c2-c2c2c2c2c202';
    if first_event is null or retry_event is null then raise exception 'retired checkpoint retry did not append both learning events'; end if;
    if first_event.attempt_number <> 1 or first_event.prior_incorrect_count <> 0 or first_event.is_correct then raise exception 'first checkpoint event history is incorrect'; end if;
    if retry_event.attempt_number <> 2 or retry_event.prior_incorrect_count <> 1 or not retry_event.is_correct then raise exception 'checkpoint retry history is incorrect'; end if;
  end $$;`,
);
const dashboard = createMemberDashboard(client, () => true);
await dashboard.initialize();
const parallelResponse = await repository.saveResponse(asset, {
  sessionId,
  position: 0,
  selected: ['b'],
  expectedRevision: 0,
  cursorPosition: 0,
  durationMs: 10,
  receiptId: 'b0b0b0b0-b0b0-40b0-80b0-b0b0b0b0b000',
});
let saved = parallelResponse;
for (let position = 1; position < asset.finalQuestions.length; position += 1) {
  saved = await repository.saveResponse(asset, {
    sessionId,
    position,
    selected: ['b'],
    expectedRevision: position,
    cursorPosition: position,
    durationMs: 10,
    receiptId: `b0b0b0b0-b0b0-40b0-80b0-b0b0b0b0b0${String(position).padStart(2, '0')}`,
  });
}
if (saved.sessions[0]?.responses['0']?.selected[0] !== 'b')
  throw new Error('member repository did not save candidate response');
const lastReceiptId = `b0b0b0b0-b0b0-40b0-80b0-b0b0b0b0b0${String(asset.finalQuestions.length - 1).padStart(2, '0')}`;
const replayed = await repository.saveResponse(asset, {
  sessionId,
  position: asset.finalQuestions.length - 1,
  selected: ['b'],
  expectedRevision: asset.finalQuestions.length,
  cursorPosition: asset.finalQuestions.length - 1,
  durationMs: 10,
  receiptId: lastReceiptId,
});
if (replayed.sessions[0]?.revision !== saved.sessions[0]?.revision)
  throw new Error('candidate final response replay changed the candidate revision');
await repository.finalize(asset, {
  sessionId,
  expectedRevision: asset.finalQuestions.length,
});
const reloadedAfterFailed = await repository.load(asset);
if (reloadedAfterFailed.sessions.find((session) => session.sessionId === sessionId)?.passed !== false)
  throw new Error('failed final result was not retained after reload');
if (
  !reloadedAfterFailed.sessions.some(
    (session) => session.sessionId === passedSessionId && session.passed === true,
  )
)
  throw new Error('previous passed result was lost after failed final reload');
if (reloadedAfterFailed.progress.passedAt !== '2026-01-01T00:10:00.123456Z')
  throw new Error(`passedAt microseconds were not preserved: ${reloadedAfterFailed.progress.passedAt}`);
psql('drop table public.fundamentals_progress_shadow cascade;');
const dashboardAfterShadowDrop = await dashboard.lessons(
  {
    index: async () => ({
      units: [{ unitId, contentVersion: version, title: 'candidate member', slug: 'candidate-member' }],
    }),
  } as Parameters<typeof dashboard.lessons>[0],
  'ja',
);
if (dashboardAfterShadowDrop[0]?.summary.unitId !== unitId)
  throw new Error('dashboard summary failed after migration shadow removal');
