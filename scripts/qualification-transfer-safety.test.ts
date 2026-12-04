import { expect, test } from 'bun:test';
import {
  importedProgress,
  qualificationProgressPrefix,
  seeded,
  setup,
  snapshot,
  transfer,
  unit,
} from './qualification-transfer-support';

test('converts a legacy paragraph step to its manifest identity', async () => {
  const paragraphUnit = { ...unit, sections: [{ ...unit.sections[0], paragraphs: ['p1', 'p2'] }] };
  const values = seeded({ stepId: 'intro/2', responses: {} });
  const setupValue = setup({
    courseId: 'c1',
    unitId: 'u1',
    progress: { reached: ['paragraph:intro:p2'], answers: {} },
    revision: 1,
  });
  await transfer(values, setupValue, paragraphUnit);
  expect(
    setupValue.calls.find(({ name }) => name === 'import_qualification_progress')?.args,
  ).toMatchObject({ p_snapshot: { reached: ['paragraph:intro:p2'], answers: {} } });
});

test('does not import malformed or stale-signature progress', async () => {
  const values = seeded({
    ...snapshot,
    responses: { q1: { ...snapshot.responses.q1, signature: 'v1-0000000000000000' } },
  });
  await expect(transfer(values, setup())).resolves.toMatchObject({
    status: 'skipped',
    reason: 'invalid',
  });
});

test('retains unknown questions and never emits them', async () => {
  const values = seeded({
    ...snapshot,
    responses: { ...snapshot.responses, legacy_question_id: snapshot.responses.q1 },
  });
  expect(await transfer(values, setup())).toEqual({ status: 'skipped', reason: 'invalid' });
  expect(values.has(`${qualificationProgressPrefix}c1.u1`)).toBe(true);
});

test('rejects a response with unapproved fields without deleting the source', async () => {
  const values = seeded();
  const response = setup({
    courseId: 'c1',
    unitId: 'u1',
    progress: importedProgress,
    revision: 1,
    token: 'must-not-leak',
  });
  await expect(transfer(values, response)).rejects.toThrow('receipt');
  expect(values.has(`${qualificationProgressPrefix}c1.u1`)).toBe(true);
});
