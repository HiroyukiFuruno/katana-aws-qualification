import assert from 'node:assert/strict';
import { candidate, changed, expectCode, rpc, save } from './learning-plan-rest-helpers.ts';
import { type AuthSession, createSessions, request } from './rest-client.ts';

async function tracking(session: AuthSession, generation = 0) {
  const value = await rpc(session, 'list_learning_plan_tracking', {
    p_expected_generation: generation,
  });
  assert(value && typeof value === 'object');
  const result = value as Record<'plans' | 'scopes' | 'observations', unknown>;
  const { plans, scopes, observations } = result;
  assert(Array.isArray(plans) && Array.isArray(scopes) && Array.isArray(observations));
  return { plans, scopes, observations };
}

export async function verifyLearningPlanTrackingPostgrest() {
  const [member, other] = await createSessions();
  await rpc(member, 'initialize_learning_state', {});
  await rpc(other, 'initialize_learning_state', {});
  const args = {
    p_certification_id: 'saa-c03',
    p_kind: 'lesson',
    p_activity_id: 'aws-foundations',
    p_completion_version: 'a'.repeat(64),
    p_expected_tracking_since: '2000-01-01T00:00:00Z',
    p_expected_generation: 0,
  };
  async function scope(owner: AuthSession) {
    const value = (await rpc(owner, 'learning_plan_completion_scope', {
      p_kind: args.p_kind,
      p_activity_id: args.p_activity_id,
      p_expected_generation: args.p_expected_generation,
    })) as Record<string, string>;
    return value[args.p_certification_id];
  }
  const finish = (owner: AuthSession, since = args.p_expected_tracking_since) =>
    rpc(owner, 'record_learning_plan_completion', { ...args, p_expected_tracking_since: since });
  assert.equal(await finish(member), false);
  const created = await save(member, candidate(), null);
  const originalScope = await scope(member);
  assert(originalScope);
  assert.equal(await scope(other), undefined);
  assert.equal(await finish(other, originalScope), false);
  assert.deepEqual(await tracking(other), { plans: [], scopes: [], observations: [] });
  assert.deepEqual(await Promise.all([finish(member, originalScope), finish(member, originalScope)]), [
    true,
    true,
  ]);
  const done = await tracking(member);
  assert.equal(done.plans.length, 1);
  assert.equal(done.scopes.length, 1);
  assert.equal(done.observations.length, 1, 'Matching retries must remain one completion.');
  assert.equal(done.observations[0].completionVersion, 'a'.repeat(64));
  assert.equal((await request('/learning_plan_completions', { token: member.access_token })).ok, false);
  assert.equal(
    (await request('/rpc/record_learning_plan_completion', { method: 'POST', body: args })).ok,
    false,
  );
  await expectCode(
    await request('/rpc/record_learning_plan_completion', {
      method: 'POST',
      token: member.access_token,
      body: { ...args, p_kind: 'mock' },
    }),
    '22023',
    'Mock completion claim',
  );

  const rescheduled = await save(member, changed(created, { weeklyMinutes: 360 }), 0);
  assert.deepEqual((await tracking(member)).observations, done.observations);
  const shifted = await save(
    member,
    changed(rescheduled, {
      startOn: '2000-01-01',
      daysOff: [],
      items: rescheduled.items.map((item) =>
        item.id === args.p_activity_id ? { ...item, date: '2000-01-01' } : item,
      ),
    }),
    rescheduled.revision,
  );
  assert.equal((await tracking(member)).observations.length, 0);
  const newScope = await scope(member);
  assert(newScope);
  assert.notEqual(newScope, originalScope);
  assert.equal(
    await finish(member, originalScope),
    false,
    'Old requests cannot be retried into a new plan scope.',
  );
  assert.equal((await tracking(member)).observations.length, 0);
  assert.equal(await finish(member, newScope), true);
  const cancelled = await save(member, changed(shifted, { status: 'cancelled' }), shifted.revision);
  assert.equal(await finish(member, newScope), false);
  assert.equal((await tracking(member)).observations.length, 0);
  await save(member, changed(cancelled, { status: 'active' }), cancelled.revision);
  assert.equal((await tracking(member)).observations.length, 1);

  assert.equal(await rpc(member, 'reset_my_learning_data', { p_expected_generation: 0 }), 1);
  const reset = await tracking(member, 1);
  assert.equal(reset.plans.length, 1, 'Resetting results must keep the saved schedule.');
  assert.equal(reset.observations.length, 0);
  await expectCode(
    await request('/rpc/record_learning_plan_completion', {
      method: 'POST',
      token: member.access_token,
      body: args,
    }),
    'PT409',
    'Completion after progress reset with prior generation',
  );
  console.log('Learning plan results verified against real PostgREST and PostgreSQL.');
}
