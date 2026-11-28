import { expect, test } from 'bun:test';
import type { DecisionQuestion } from '../src/applied/serviceLessons/assessment';
import {
  answerServiceRetention,
  readServiceRetention,
  retentionAvailableAt,
  retentionDelay,
  retentionRetryDelay,
  serviceRetentionState,
  startServiceRetention,
} from '../src/applied/serviceLessons/serviceRetention';

const observed = Date.parse('2026-10-04T00:00:00.000Z');
const available = observed + retentionDelay;
const pair = { actionId: 'read', reasonId: 'enough' };
const wrong = { actionId: 'write', reasonId: 'enough' };
const questions: DecisionQuestion[] = ['a', 'b'].map((id) => ({
  id,
  skillId: id,
  scenario: id,
  actions: [
    { id: 'read', text: 'Read' },
    { id: 'write', text: 'Write' },
  ],
  reasons: [{ id: 'enough', text: 'Enough' }],
  accepted: [pair],
  explanation: id,
}));

test('a retention assessment opens one week after the observed completion and refuses early answers', () => {
  const initial = startServiceRetention(observed);
  expect(serviceRetentionState(undefined, available)).toBe('not-scheduled');
  expect(serviceRetentionState(initial, available - 1)).toBe('waiting');
  expect(answerServiceRetention(initial, questions, 'a', pair, available - 1)).toBe(initial);
  expect(serviceRetentionState(initial, available)).toBe('available');
  expect(new Date(retentionAvailableAt(initial)).valueOf()).toBe(available);
});

test('partial answers reload and a failed assessment reopens only after the retry date', () => {
  const initial = startServiceRetention(observed);
  expect(answerServiceRetention(initial, questions, 'b', pair, available)).toBe(initial);
  const partial = answerServiceRetention(initial, questions, 'a', wrong, available);
  const restored = readServiceRetention(JSON.stringify(partial), questions);
  expect(restored?.answers).toEqual({ a: wrong });
  if (!restored) throw new Error('Partial retention state was lost.');
  const failed = answerServiceRetention(restored, questions, 'b', pair, available);
  expect(failed.failedAttempts).toBe(1);
  expect(failed.answers).toEqual({});
  expect(failed.observedCompletionAt).toBe(initial.observedCompletionAt);
  const retry = available + retentionRetryDelay;
  expect(serviceRetentionState(failed, retry - 1)).toBe('waiting-to-retry');
  expect(answerServiceRetention(failed, questions, 'a', pair, retry - 1)).toBe(failed);
  expect(serviceRetentionState(failed, retry)).toBe('available');
  const first = answerServiceRetention(failed, questions, 'a', pair, retry);
  const passed = answerServiceRetention(first, questions, 'b', pair, retry);
  expect(serviceRetentionState(passed, retry)).toBe('mastered');
  expect(readServiceRetention(JSON.stringify(passed), questions)?.masteredAt).toBe(
    new Date(retry).toISOString(),
  );
});

test('damaged or obsolete retention records cannot show a completed check', () => {
  const initial = startServiceRetention(observed);
  expect(readServiceRetention('{', questions)).toBeUndefined();
  expect(
    readServiceRetention(JSON.stringify({ ...initial, failedAttempts: 1 }), questions),
  ).toBeUndefined();
  expect(
    readServiceRetention(
      JSON.stringify({
        ...initial,
        masteredAt: new Date(available).toISOString(),
        answers: { a: pair },
      }),
      questions,
    ),
  ).toBeUndefined();
  expect(
    readServiceRetention(
      JSON.stringify({
        ...initial,
        answers: { old: pair, a: { actionId: 'removed-choice', reasonId: 'enough' } },
      }),
      questions,
    ),
  ).toBeUndefined();
  expect(
    readServiceRetention(JSON.stringify({ ...initial, answers: { b: pair } }), questions),
  ).toBeUndefined();
  expect(
    readServiceRetention(JSON.stringify({ ...initial, answers: { a: pair, b: pair } }), questions),
  ).toBeUndefined();
});
