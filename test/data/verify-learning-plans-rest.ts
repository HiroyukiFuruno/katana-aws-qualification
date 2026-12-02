import assert from 'node:assert/strict';
import {
  candidate,
  changed,
  createUnrelatedLearningData,
  expectCode,
  list,
  rpc,
  save,
} from './learning-plan-rest-helpers.ts';
import { createSessions, request } from './rest-client.ts';

export async function verifyLearningPlansPostgrest() {
  const [first, second] = await createSessions();
  await rpc(first, 'initialize_learning_state', {});
  await rpc(second, 'initialize_learning_state', {});
  const unrelated = await createUnrelatedLearningData(first);
  assert.deepEqual(await list(first), []);

  const initial = candidate();
  const created = await save(first, initial, null);
  assert.equal(created.revision, 0, 'Initial plan did not start at revision zero.');
  assert.deepEqual(created.items, initial.items, 'Initial plan changed ordered activities.');

  const retried = await save(first, initial, null);
  assert.deepEqual(retried, created, 'Exact retry changed the saved snapshot or revision.');

  const revisionOnePlan = changed(initial, { weeklyMinutes: 360 });
  const revisionOne = await save(first, revisionOnePlan, 0);
  assert.equal(revisionOne.revision, 1, 'Changed snapshot did not increment revision.');
  await expectCode(
    await request('/rpc/save_learning_plan', {
      token: first.access_token,
      method: 'POST',
      body: {
        p_plan: changed(revisionOnePlan, { weeklyMinutes: 420 }),
        p_expected_revision: 0,
        p_expected_generation: 0,
      },
    }),
    'PT412',
    'Changed stale snapshot',
  );

  const contenderA = changed(revisionOnePlan, { weeklyMinutes: 420 });
  const contenderB = changed(revisionOnePlan, { weeklyMinutes: 480 });
  const results = await Promise.all([
    request('/rpc/save_learning_plan', {
      token: first.access_token,
      method: 'POST',
      body: { p_plan: contenderA, p_expected_revision: 1, p_expected_generation: 0 },
    }),
    request('/rpc/save_learning_plan', {
      token: first.access_token,
      method: 'POST',
      body: { p_plan: contenderB, p_expected_revision: 1, p_expected_generation: 0 },
    }),
  ]);
  assert.equal(
    results.filter((result) => result.ok).length,
    1,
    'Competing CAS writes did not have exactly one winner.',
  );
  const rejected = results.find((result) => !result.ok);
  assert(rejected, 'Competing CAS writes did not reject a loser.');
  await expectCode(rejected, 'PT412', 'Competing CAS loser');
  const afterRace = (await list(first))[0];
  assert.equal(afterRace.revision, 2, 'Competing winner did not advance exactly one revision.');

  const invalidLaterItem = changed(afterRace, {
    items: [...afterRace.items, { id: 'invalid-later', kind: 'mock', date: '0001-01-01', minutes: 0 }],
  });
  await expectCode(
    await request('/rpc/save_learning_plan', {
      token: first.access_token,
      method: 'POST',
      body: {
        p_plan: invalidLaterItem,
        p_expected_revision: afterRace.revision,
        p_expected_generation: 0,
      },
    }),
    '22023',
    'Invalid later item',
  );
  assert.deepEqual(
    (await list(first))[0],
    afterRace,
    'Invalid replacement left a partial plan snapshot.',
  );

  const cancelled = await save(first, changed(afterRace, { status: 'cancelled' }), afterRace.revision);
  assert.equal(cancelled.status, 'cancelled');
  assert.deepEqual(cancelled.items, afterRace.items, 'Cancellation removed planned activities.');
  const resumed = await save(first, changed(cancelled, { status: 'active' }), cancelled.revision);
  assert.equal(resumed.status, 'active');
  assert.deepEqual(resumed.items, afterRace.items, 'Resume changed planned activities.');

  assert.deepEqual(await list(second), [], 'A distinct owner received another owner plan.');
  const directRead = await request('/learning_plans', { token: first.access_token });
  assert.equal(directRead.ok, false, 'Direct learning-plan read was granted.');
  const anonymous = await request('/rpc/list_learning_plans', {
    method: 'POST',
    body: { p_expected_generation: 0 },
  });
  assert.equal(anonymous.ok, false, 'Anonymous learning-plan RPC was granted.');

  const milestones = (await rpc(first, 'list_certification_milestones', {
    p_expected_generation: 0,
  })) as { id: string }[];
  assert.equal(
    milestones.some((row) => row.id === unrelated.milestoneId),
    true,
    'Plan persistence changed manual milestones.',
  );
  const events = await request(`/learning_events?event_id=eq.${unrelated.eventId}`, {
    token: first.access_token,
  });
  assert.equal(events.ok, true, 'Learning event read failed after plan persistence.');
  assert.equal((await events.json()).length, 1, 'Plan persistence changed learning data.');
  console.log(
    'Learning plans PostgREST: ownership, snapshots, CAS, retries, isolation, and scope verified.',
  );
}
