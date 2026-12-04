import { expect, test } from 'bun:test';
import { saveChangedQualificationAnswers } from '../src/qualificationLearning/qualificationAnswerMutations';
import {
  retainSavedAnswersForRetry,
  saveQualificationAnswerChanges,
} from '../src/qualificationLearning/qualificationAnswerSave';

const record = (revision = 1) => ({ revision, progress: {}, reached: [] });
const base = {
  stepId: 's1',
  responses: { q1: { selected: ['a'], submitted: true, signature: 'v1-0000000000000000' } },
};

test('second answer conflict keeps the second target and first success', async () => {
  const calls: string[] = [];
  const targets: string[] = [];
  const repository = {
    save: async () => record(),
    discardAndLoad: async () => record(),
    saveAnswer: async (id: string) => {
      calls.push(id);
      if (id === 'q2') throw Object.assign(new Error('conflict'), { code: 'PT412' });
      return record();
    },
  };
  await expect(
    saveChangedQualificationAnswers(
      repository,
      base,
      {
        ...base,
        responses: {
          ...base.responses,
          q2: { selected: ['b'], submitted: true, signature: 'v1-0000000000000000' },
        },
      },
      { q1: 0, q2: 0 },
      ['q1', 'q2'],
      (id) => targets.push(id),
    ),
  ).rejects.toMatchObject({ code: 'PT412' });
  expect(calls).toEqual(['q1', 'q2']);
  expect(targets).toEqual(['q1', 'q2']);
});

test('removed answer is sent as an unsubmitted empty response', async () => {
  let saved: unknown[] = [];
  const repository = {
    save: async () => record(),
    discardAndLoad: async () => record(),
    saveAnswer: async (...args: unknown[]) => {
      saved = args;
      return record();
    },
  };
  await saveChangedQualificationAnswers(
    repository,
    base,
    { stepId: 's1', responses: {} },
    { q1: 3 },
    ['q1'],
    () => {},
  );
  expect(saved).toEqual(['q1', [], false, 'v1-0000000000000000', 3]);
});

test('position retry skips an answer that already succeeded', async () => {
  const calls: string[] = [];
  const repository = {
    saveAnswer: async (id: string) => {
      calls.push(id);
      return record();
    },
  };
  const saved: string[] = [];
  await saveChangedQualificationAnswers(
    repository,
    base,
    { ...base, stepId: 's2' },
    { q1: 0 },
    ['q1'],
    () => {},
    [],
    (questionId) => saved.push(questionId),
  );
  await saveChangedQualificationAnswers(
    repository,
    base,
    { ...base, stepId: 's2' },
    { q1: 0 },
    ['q1'],
    () => {},
    saved,
  );
  expect(calls).toEqual(['q1']);
});

test('stored-progress recovery clears the saved-answer suppression before a later answer', async () => {
  const calls: string[] = [];
  const repository = {
    saveAnswer: async (id: string) => {
      calls.push(id);
      return record();
    },
  };
  const savedAnswers = new Map([['q1', JSON.stringify(base.responses.q1)]]);
  const fingerprint = (response: typeof base.responses.q1 | undefined) => JSON.stringify(response);
  const clearSavedAnswers = () => savedAnswers.clear();
  clearSavedAnswers();
  await saveQualificationAnswerChanges({
    repository,
    before: base,
    next: { ...base, responses: { q1: { ...base.responses.q1, selected: ['b'] } } },
    answerRevisions: { q1: 1 },
    savedAnswers,
    fingerprint,
    onTarget: () => {},
  });
  expect(calls).toEqual(['q1']);
});

test('a fresh save after reload does not reuse the failed operation fingerprint', () => {
  const saved = new Map([['q1', 'saved']]);
  const pending = { ...base };
  retainSavedAnswersForRetry(saved, pending, pending);
  expect(saved.size).toBe(1);
  retainSavedAnswersForRetry(saved, pending, { ...pending });
  expect(saved.size).toBe(0);
});
