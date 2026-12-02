import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import type { PlanToSave as Plan, SavedPlan } from '../../src/learningPlan/savedPlanCodec.ts';
import { type AuthSession, request } from './rest-client.ts';

const planKeys = [
  'certificationId',
  'daysOff',
  'deadline',
  'freeWeekdays',
  'items',
  'revision',
  'startOn',
  'status',
  'weeklyMinutes',
];

export function candidate(status: Plan['status'] = 'active'): Plan {
  return {
    certificationId: 'saa-c03',
    status,
    startOn: '0001-01-01',
    deadline: '9999-12-31',
    weeklyMinutes: 300,
    freeWeekdays: [1, 3, 5],
    daysOff: ['0001-01-01', '9999-12-31'],
    items: [
      { id: 'aws-foundations', kind: 'lesson', date: '0001-01-01', minutes: 60 },
      { id: 'architecture-case', kind: 'applied', date: '9999-12-31', minutes: 120 },
    ],
  };
}

export function changed(source: Plan | SavedPlan, changes: Partial<Plan>): Plan {
  const { revision: _revision, ...plan } = source as SavedPlan;
  return { ...structuredClone(plan), ...changes };
}

function saved(value: unknown): asserts value is SavedPlan {
  assert(
    value && typeof value === 'object' && !Array.isArray(value),
    'Learning plan RPC returned a non-object.',
  );
  assert.deepEqual(Object.keys(value).sort(), planKeys, 'Learning plan RPC leaked or omitted fields.');
  const plan = value as SavedPlan;
  assert.equal(typeof plan.revision, 'number');
  assert.equal(Array.isArray(plan.freeWeekdays), true);
  assert.equal(Array.isArray(plan.daysOff), true);
  assert.equal(Array.isArray(plan.items), true);
}

export async function rpc(session: AuthSession, name: string, body: object): Promise<unknown> {
  const response = await request(`/rpc/${name}`, {
    token: session.access_token,
    method: 'POST',
    body,
  });
  const value: unknown = await response.json();
  if (!response.ok)
    throw new Error(`Learning-plan RPC ${name} failed: ${response.status} ${JSON.stringify(value)}`);
  return value;
}

export async function expectCode(response: Response, code: string, label: string) {
  const value = (await response.json()) as { code?: string };
  assert.equal(response.ok, false, `${label} unexpectedly succeeded.`);
  assert.equal(value.code, code, `${label} returned ${value.code ?? 'no code'}, not ${code}.`);
}

export async function save(session: AuthSession, plan: Plan, revision: number | null) {
  const value = await rpc(session, 'save_learning_plan', {
    p_plan: plan,
    p_expected_revision: revision,
    p_expected_generation: 0,
  });
  saved(value);
  return value;
}

export async function list(session: AuthSession) {
  const value = await rpc(session, 'list_learning_plans', { p_expected_generation: 0 });
  assert(Array.isArray(value), 'Learning plan list did not return an array.');
  value.forEach(saved);
  return value;
}

function learningEvent(eventId: string) {
  return {
    event_id: eventId,
    schema_version: 1,
    certification_id: 'saa-c03',
    question_id: 'learning-plan-scope',
    question_revision: 1,
    source_version: '2026-11',
    category: 'architecture',
    answer_format: 'choice-single',
    mode: 'study',
    answered_at: '2026-11-29T00:00:00Z',
    selected: ['A'],
    correct: ['A'],
    is_correct: true,
    duration_ms: 10,
    attempt_number: 1,
    prior_incorrect_count: 0,
    reward: 1,
  };
}

export async function createUnrelatedLearningData(session: AuthSession) {
  const milestoneId = randomUUID();
  await rpc(session, 'save_certification_milestone', {
    p_id: milestoneId,
    p_certification_id: 'saa-c03',
    p_kind: 'study',
    p_title: 'Manual milestone remains manual',
    p_planned_on: '2027-06-02',
    p_planned_at: null,
    p_completed: false,
    p_expected_revision: null,
    p_expected_generation: 0,
  });
  const eventId = randomUUID();
  await rpc(session, 'append_learning_event', {
    p_event: learningEvent(eventId),
    p_expected_generation: 0,
  });
  return { eventId, milestoneId };
}
