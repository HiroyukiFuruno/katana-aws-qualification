import { requestAsRole } from '../test/data/rest-client';
import { asset, unitId, userId } from './current-candidate-member-fixture';

const manifestId = 'b6b6b6b6-b6b6-46b6-86b6-b6b6b6b6b606';
const completedFinal = {
  sessionId: '95959595-9595-4959-8959-959595959595',
  startedAt: '2026-01-01T00:00:00.000Z',
  submittedAt: '2026-01-01T00:10:00.000Z',
  questionOrder: asset.finalQuestions.map((question, position) => ({
    position,
    questionId: question.id,
    revision: question.revision,
    sourceVersion: question.version,
  })),
  responses: Object.fromEntries(
    asset.finalQuestions.map((question, position) => [
      String(position),
      {
        questionRef: {
          questionId: question.id,
          revision: question.revision,
          sourceVersion: question.version,
        },
        selected: ['a'],
        selectedAt: '2026-01-01T00:05:00.000Z',
        durationMs: 10,
      },
    ]),
  ),
  eventIds: asset.finalQuestions.map(
    (_, position) => `${String(position + 1).padStart(8, '0')}-0000-4000-8000-000000000000`,
  ),
};
const payload = {
  unitId,
  contentVersion: asset.contentVersion,
  completedSlideIds: ['candidate-member-slide'],
  completedCheckpointIds: ['candidate-member-checkpoint'],
  furthestPlanPosition: 2,
  resumeStage: 'result',
  resumeStepId: null,
  checkpointReceipts: [
    {
      stepId: 'candidate-member-checkpoint',
      receiptId: 'a0a00000-0000-4000-8000-000000000000',
      questionRef: {
        questionId: 'candidate-member-checkpoint',
        revision: 1,
        sourceVersion: asset.contentVersion,
      },
      selected: ['a'],
      answeredAt: '2026-01-01T00:01:00.000Z',
      durationMs: 10,
    },
  ],
  activeFinal: null,
  submittedFinals: [completedFinal],
};
const begin = await requestAsRole('/rpc/begin_migration', 'authenticated', userId, {
  method: 'POST',
  body: {
    p_declared_rows: 1,
    p_expected_generation: 0,
    p_fingerprint: 'd'.repeat(64),
    p_manifest_id: manifestId,
    p_schema_version: 1,
    p_source_name: 'fundamentals-progress-local-storage',
  },
});
if (!begin.ok) throw new Error(`completed migration begin failed: ${begin.status}`);
const request = () =>
  requestAsRole('/rpc/import_fundamentals_unit_current_candidate', 'authenticated', userId, {
    method: 'POST',
    body: {
      p_expected_generation: 0,
      p_manifest_id: manifestId,
      p_source_row_id: `${unitId}:${asset.contentVersion}`,
      p_payload: payload,
    },
  });
const [response, concurrentRetry] = await Promise.all([request(), request()]);
if (!response.ok)
  throw new Error(`candidate completed import failed: ${response.status} ${await response.text()}`);
if (!concurrentRetry.ok)
  throw new Error(
    `candidate concurrent retry failed: ${concurrentRetry.status} ${await concurrentRetry.text()}`,
  );
const result = (await response.json()) as {
  progress?: { resumeStage?: string };
  sessions?: Array<{ state?: string; score?: number; passed?: boolean }>;
};
if (
  result.progress?.resumeStage !== 'result' ||
  result.sessions?.[0]?.score !== 12 ||
  result.sessions[0]?.passed !== true
)
  throw new Error('candidate completed import did not retain grading result');
console.log('candidate completed import integration passed');
