import { readLessonSnapshot } from '../src/fundamentals/state/snapshotCodec';
import { requestAsRole } from '../test/data/rest-client';
import { asset, setupSql, unitId, userId, version } from './current-candidate-member-fixture';
import { createCandidateRpcClient, psql, psqlAsDatabaseOwner } from './current-candidate-test-shared';
import { verifyRetiredRpcImport } from './verify-retired-rpc-import';

const client = createCandidateRpcClient();
psql(setupSql);
await client.rpc('initialize_learning_state', {});
await client.rpc('ensure_fundamentals_progress_current_candidate_for_current_user', {
  p_unit_id: unitId,
  p_content_version: version,
  p_generation: 0,
});
const beforeRetirement = await client.rpc<Array<{ unitId: string; revision: number }>>(
  'load_fundamentals_progress_current_candidate',
  { p_expected_generation: 0 },
);
const beforeRevision = beforeRetirement.find((row) => row.unitId === unitId)?.revision;
if (beforeRevision === undefined) throw new Error('pre-retirement candidate row missing');
await client.rpc('record_fundamentals_step_current_candidate', {
  p_unit_id: unitId,
  p_content_version: version,
  p_kind: 'slide',
  p_step_id: 'candidate-member-slide',
  p_selected: null,
  p_expected_revision: beforeRevision,
  p_expected_generation: 0,
  p_receipt_id: 'c1d1d1d1-d1d1-41d1-81d1-d1d1d1d1d101',
  p_duration_ms: 10,
});
psql('drop table public.fundamentals_unit_progress;');
psql('select public.install_fundamentals_current_candidate_retired_rpc_wrappers();');
psqlAsDatabaseOwner(`
insert into auth.users(id,email) values ('97979797-9797-4979-8979-979797979999','other-candidate-member@example.test');
insert into public.learning_state(user_id) values ('97979797-9797-4979-8979-979797979999');
select set_config('request.jwt.claim.sub','97979797-9797-4979-8979-979797979999',false);
do $$ declare v_result jsonb; begin
  select public.fundamentals_current_candidate_legacy_session_result(
    '96969696-9696-4969-8969-969696969696', 0, '{}'::jsonb
  ) into v_result;
  if v_result is not null then raise exception 'legacy session helper crossed user boundary'; end if;
end $$;
`);

const load = await requestAsRole('/rpc/load_fundamentals_snapshot', 'authenticated', userId, {
  method: 'POST',
  body: { p_unit_id: unitId, p_content_version: version, p_expected_generation: 0 },
});
if (!load.ok) throw new Error(`legacy load failed: ${load.status} ${await load.text()}`);
const loaded = await load.json();
readLessonSnapshot(loaded, asset);

const step = await requestAsRole('/rpc/record_fundamentals_step', 'authenticated', userId, {
  method: 'POST',
  body: {
    p_unit_id: unitId,
    p_content_version: version,
    p_kind: 'slide',
    p_step_id: 'candidate-member-slide',
    p_selected: null,
    p_expected_revision: loaded.progress.revision,
    p_expected_generation: 0,
    p_receipt_id: 'd1d1d1d1-d1d1-41d1-81d1-d1d1d1d1d101',
    p_duration_ms: 10,
  },
});
if (!step.ok) throw new Error(`legacy step failed: ${step.status} ${await step.text()}`);
readLessonSnapshot(await step.json(), asset);

const started = await requestAsRole('/rpc/start_fundamentals_final', 'authenticated', userId, {
  method: 'POST',
  body: {
    p_session_id: '96969696-9696-4969-8969-969696969696',
    p_unit_id: unitId,
    p_content_version: version,
    p_expected_progress_revision: loaded.progress.revision + 1,
    p_expected_generation: 0,
  },
});
if (!started.ok) throw new Error(`legacy start failed: ${started.status} ${await started.text()}`);
const startedSnapshot = await started.json();
readLessonSnapshot(startedSnapshot, asset);
const replayedStart = await requestAsRole('/rpc/start_fundamentals_final', 'authenticated', userId, {
  method: 'POST',
  body: {
    p_session_id: '96969696-9696-4969-8969-969696969696',
    p_unit_id: unitId,
    p_content_version: version,
    p_expected_progress_revision: startedSnapshot.progress.revision,
    p_expected_generation: 0,
  },
});
if (!replayedStart.ok)
  throw new Error(`legacy start replay failed: ${replayedStart.status} ${await replayedStart.text()}`);
const replayedStartSnapshot = await replayedStart.json();
readLessonSnapshot(replayedStartSnapshot, asset);
if (
  replayedStartSnapshot.sessions.filter(
    (session: { sessionId: string }) => session.sessionId === '96969696-9696-4969-8969-969696969696',
  ).length !== 1
)
  throw new Error('legacy start replay duplicated the final session');
let sessionRevision = startedSnapshot.sessions.find(
  (session: { sessionId: string }) => session.sessionId === '96969696-9696-4969-8969-969696969696',
)?.revision;
if (typeof sessionRevision !== 'number') throw new Error('legacy start omitted session revision');

for (let position = 0; position < asset.finalQuestions.length; position += 1) {
  const question = asset.finalQuestions[position];
  const response = await requestAsRole(
    '/rpc/save_fundamentals_final_response',
    'authenticated',
    userId,
    {
      method: 'POST',
      body: {
        p_session_id: '96969696-9696-4969-8969-969696969696',
        p_expected_revision: sessionRevision,
        p_position: position,
        p_question_ref: {
          questionId: question.id,
          revision: question.revision,
          sourceVersion: question.version,
        },
        p_selected: ['b'],
        p_expected_generation: 0,
        p_receipt_id: `e1e1e1e1-e1e1-41e1-81e1-e1e1e1e1e1${String(position).padStart(2, '0')}`,
        p_duration_ms: 10,
        p_cursor_position: position,
      },
    },
  );
  if (!response.ok)
    throw new Error(`legacy final response failed: ${response.status} ${await response.text()}`);
  const responseSnapshot = await response.json();
  readLessonSnapshot(responseSnapshot, asset);
  sessionRevision = responseSnapshot.sessions.find(
    (session: { sessionId: string }) => session.sessionId === '96969696-9696-4969-8969-969696969696',
  )?.revision;
  if (typeof sessionRevision !== 'number')
    throw new Error('legacy final response omitted session revision');
}

const finalized = await requestAsRole('/rpc/finalize_fundamentals_final', 'authenticated', userId, {
  method: 'POST',
  body: {
    p_session_id: '96969696-9696-4969-8969-969696969696',
    p_expected_revision: sessionRevision,
    p_expected_generation: 0,
  },
});
if (!finalized.ok)
  throw new Error(`legacy finalize failed: ${finalized.status} ${await finalized.text()}`);
readLessonSnapshot(await finalized.json(), asset);

await verifyRetiredRpcImport(client);

console.log('retired RPC compatibility and import-helper isolation verified');
