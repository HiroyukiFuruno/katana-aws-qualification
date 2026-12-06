import { createCurrentCandidateMemberLessonRepository } from '../src/fundamentals/state/currentCandidateMemberRepository';
import {
  asset,
  passedSessionId,
  sessionId,
  setupSql,
  unitId,
  userId,
} from './current-candidate-member-fixture';
import { createCandidateRpcClient, psql } from './current-candidate-test-shared';

const newUserId = '97979797-9797-4979-8979-979797979998';

psql(setupSql);
psql(
  `delete from public.fundamentals_final_sessions where user_id = '${userId}' and session_id = '${passedSessionId}';`,
);
psql(
  'drop table public.fundamentals_unit_progress; drop table public.fundamentals_progress_shadow cascade;',
);
psql(`insert into auth.users(id,email) values ('${newUserId}','new-candidate-user@example.test');
insert into public.learning_state(user_id) values ('${newUserId}');
do $$ begin
  perform public.ensure_fundamentals_progress_current_candidate('${newUserId}', '${unitId}', '${asset.contentVersion}', 0);
  if not exists (select 1 from public.fundamentals_progress_current_candidate where user_id = '${newUserId}' and unit_id = '${unitId}' and generation = 0) then
    raise exception 'unstarted candidate initialization did not create a row';
  end if;
end $$;`);
psql(`do $$ begin
  perform public.ensure_fundamentals_progress_current_candidate('${userId}', '${unitId}', repeat('c', 64), 0);
  raise exception 'unregistered candidate content version was accepted';
exception when sqlstate '22023' then null;
end $$;`);
const client = createCandidateRpcClient();
const repository = createCurrentCandidateMemberLessonRepository({ client, isCurrent: () => true });
await repository.initialize();
const initial = await repository.load(asset);
if (initial.sessions.some((session) => session.passed === true))
  throw new Error('no-prior-passed fixture unexpectedly had a passed result');
await repository.startFinal(asset, { sessionId, expectedRevision: initial.progress.revision });
for (let position = 0; position < asset.finalQuestions.length; position += 1) {
  await repository.saveResponse(asset, {
    sessionId,
    position,
    selected: ['b'],
    expectedRevision: position,
    cursorPosition: position,
    durationMs: 10,
    receiptId: `d0d0d0d0-d0d0-40d0-80d0-d0d0d0d0d0${String(position).padStart(2, '0')}`,
  });
}
const result = await repository.finalize(asset, {
  sessionId,
  expectedRevision: asset.finalQuestions.length,
});
const failed = result.sessions.find((session) => session.sessionId === sessionId);
if (failed?.passed !== false) throw new Error('no-prior-passed failed final was not retained as failed');
if (result.sessions.some((session) => session.passed === true))
  throw new Error('no-prior-passed failed final created a passed result');
const reloaded = await repository.load(asset);
if (reloaded.sessions.find((session) => session.sessionId === sessionId)?.passed !== false)
  throw new Error('no-prior-passed failed final was not retained after reload');
const summaries = await client.rpc<Array<{ passedAt: string | null; latestScore: number | null }>>(
  'load_fundamentals_progress_current_candidate_summaries',
  { p_units: [{ unitId, contentVersion: asset.contentVersion }], p_expected_generation: 0 },
);
if (summaries[0]?.passedAt !== null)
  throw new Error('failed final incorrectly populated summary passedAt');
psql(`do $$ begin
  if not exists (select 1 from public.fundamentals_final_sessions
    where user_id = '${userId}' and session_id = '${sessionId}' and state = 'submitted' and passed = false)
    then raise exception 'no-prior-passed failed final was not persisted';
  end if;
end $$;`);
console.log('failed-final candidate integration passed: no prior passed result');
