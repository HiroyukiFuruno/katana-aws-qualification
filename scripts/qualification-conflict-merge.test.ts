import { expect, test } from 'bun:test';
import { mergeConflictAnswer } from '../src/qualificationLearning/qualificationConflictMerge';
import { loadQualificationStored } from '../src/qualificationLearning/qualificationConflictResolution';

const answer = (selected: string[]) => ({ selected, submitted: true, signature: 'v1-0000000000000000' });
test('re-entry merge replaces only the selected question', () => {
  const latest = { stepId: 's1', responses: { q1: answer(['server']), q2: answer(['new']) } };
  const local = { stepId: 's1', responses: { q1: answer(['local']), q2: answer(['old']) } };
  const merged = mergeConflictAnswer(latest, local, { operation: 'answer', questionId: 'q1' });
  expect(merged.responses).toEqual({ q1: answer(['local']), q2: answer(['new']) });
});
test('re-entry merge can remove only the selected question', () => {
  const latest = { stepId: 's1', responses: { q1: answer(['server']), q2: answer(['new']) } };
  const merged = mergeConflictAnswer(
    latest,
    { stepId: 's1', responses: { q2: answer(['old']) } },
    { operation: 'answer', questionId: 'q1' },
  );
  expect(merged.responses).toEqual({ q2: answer(['new']) });
});

test('position conflict keeps latest answers while applying local position', () => {
  const latest = {
    stepId: 's2',
    responses: { q1: answer(['server']) },
    unresolvedReached: ['paragraph:unknown:p1'],
  };
  const local = { stepId: 's1', responses: { q1: answer(['old']) } };
  expect(
    mergeConflictAnswer(latest, local, { operation: 'position', reachedId: 'paragraph:s1:p1' }),
  ).toEqual({
    stepId: 's1',
    responses: { q1: answer(['server']) },
    unresolvedReached: ['paragraph:unknown:p1'],
  });
});

test('re-entry stored-answer choice discards the persisted answer target', async () => {
  let discarded: unknown;
  let view: unknown;
  const repository = {
    load: async () => undefined,
    save: async () => ({ revision: 0, progress: {}, reached: [] }),
    discardAndLoad: async (target: unknown) => {
      discarded = target;
      return undefined;
    },
  };
  const current = {
    current: {
      status: 'save-error' as const,
      revision: 3,
      progress: { stepId: 'check/q1', responses: {} },
      conflict: true,
      conflictTarget: { operation: 'answer' as const, questionId: 'q1' },
    },
  };
  const pending = { current: undefined };
  const busy = { current: false };
  const active = { current: 1 };
  await loadQualificationStored({
    target: { operation: 'answer', questionId: 'q1' },
    repository,
    canonical: {} as never,
    stepIds: ['check/q1'],
    manifest: undefined,
    active,
    current,
    pending,
    busy,
    setView: (next) => {
      view = typeof next === 'function' ? next(current.current) : next;
    },
  });
  expect(discarded).toEqual({ operation: 'answer', questionId: 'q1' });
  expect(view).toMatchObject({ status: 'ready' });
});
