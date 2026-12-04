import { expect, test } from 'bun:test';
import { saveChangedQualificationAnswers } from '../src/qualificationLearning/qualificationAnswerMutations';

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
