import { spawnSync } from 'node:child_process';
import { createMemberDashboard } from '../src/dashboard/memberRepository';
import { createCurrentCandidateMemberLessonRepository } from '../src/fundamentals/state/currentCandidateMemberRepository';
import type { ProgressRpcClient } from '../src/progress/types';
import { requestAsRole } from '../test/data/rest-client';
import { asset, sessionId, setupSql, unitId, userId, version } from './current-candidate-member-fixture';

const repo = process.env.KAQ_PRODUCTION_SCHEMA_REPO;
if (!repo?.startsWith('/')) throw new Error('KAQ_PRODUCTION_SCHEMA_REPO is required');
const compose = ['compose', '-f', `${repo}/test/data/compose.yml`];
function psql(sql: string) {
  const result = spawnSync(
    'docker',
    [
      ...compose,
      'exec',
      '-T',
      'database',
      'psql',
      '-v',
      'ON_ERROR_STOP=1',
      '-U',
      'supabase_auth_admin',
      '-d',
      'kaq_data',
      '-f',
      '-',
    ],
    { input: sql, encoding: 'utf8' },
  );
  if (result.status !== 0) throw new Error(result.stderr || 'candidate member repository SQL failed');
}
async function rpc<T>(name: string, args: Record<string, unknown>, subject = userId): Promise<T> {
  const response = await requestAsRole(`/rpc/${name}`, 'authenticated', subject, {
    method: 'POST',
    body: args,
  });
  if (!response.ok) throw new Error(`${name}: ${response.status} ${await response.text()}`);
  return (await response.json()) as T;
}
psql(setupSql);
const client: ProgressRpcClient = {
  rpc,
  async select() {
    throw new Error('candidate repository does not use direct selects');
  },
};
const repository = createCurrentCandidateMemberLessonRepository({ client, isCurrent: () => true });
await repository.initialize();
psql(
  "delete from public.fundamentals_progress_current_candidate where user_id = '97979797-9797-4979-8979-979797979797' and unit_id = 'fundamentals.current-member-candidate';",
);
const unresolvedDraft = await repository.resolveDraft(unitId);
if (unresolvedDraft.status !== 'inconsistent' || unresolvedDraft.candidates[0]?.sessionId !== sessionId)
  throw new Error('candidate resolver did not retain an old draft before backfill');
await repository.recordStep(asset, {
  stepId: 'candidate-member-slide',
  expectedRevision: 1,
  receiptId: 'b1b1b1b1-b1b1-41b1-81b1-b1b1b1b1b101',
  durationMs: 10,
});
await repository.startFinal(asset, { sessionId, expectedRevision: 3 });
psql('drop table public.fundamentals_unit_progress;');
psql(
  "delete from public.fundamentals_progress_current_candidate where user_id = '97979797-9797-4979-8979-979797979797' and unit_id = 'fundamentals.current-member-candidate';",
);
const recoveredAfterRetirement = await repository.load(asset);
if (!recoveredAfterRetirement.progress.completedCheckpointIds.includes('candidate-member-checkpoint'))
  throw new Error('retired progress recovery lost the checkpoint when candidate row was missing');
const dashboard = createMemberDashboard(client, () => true);
await dashboard.initialize();
const parallelResponse = await repository.saveResponse(asset, {
  sessionId,
  position: 0,
  selected: ['a'],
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
    selected: ['a'],
    expectedRevision: position,
    cursorPosition: position,
    durationMs: 10,
    receiptId: `b0b0b0b0-b0b0-40b0-80b0-b0b0b0b0b0${String(position).padStart(2, '0')}`,
  });
}
if (saved.sessions[0]?.responses['0']?.selected[0] !== 'a')
  throw new Error('member repository did not save candidate response');
const lastReceiptId = `b0b0b0b0-b0b0-40b0-80b0-b0b0b0b0b0${String(asset.finalQuestions.length - 1).padStart(2, '0')}`;
const replayed = await repository.saveResponse(asset, {
  sessionId,
  position: asset.finalQuestions.length - 1,
  selected: ['a'],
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
const newUserId = '97979797-9797-4979-8979-979797979998';
psql(
  `insert into auth.users(id,email) values ('${newUserId}','new-shadow-user@example.test'); insert into public.learning_state(user_id) values ('${newUserId}');`,
);
await rpc(
  'ensure_fundamentals_progress_current_candidate_for_current_user',
  { p_unit_id: unitId, p_content_version: version, p_generation: 0 },
  newUserId,
);
const otherUnitId = 'fundamentals.other-new-unit';
const otherVersion = 'c'.repeat(64);
psql(
  `insert into public.published_fundamentals_catalogs(unit_id,content_version,content_hash,plan,final_questions) values ('${otherUnitId}','${otherVersion}',extensions.digest('other','sha256'),'[{"position":0,"kind":"slide","id":"other-slide","required":true}]'::jsonb,'[]'::jsonb);`,
);
await rpc('ensure_fundamentals_progress_current_candidate_for_current_user', {
  p_unit_id: otherUnitId,
  p_content_version: otherVersion,
  p_generation: 0,
});
