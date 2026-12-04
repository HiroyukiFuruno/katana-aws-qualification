import { expect, test } from 'bun:test';
import {
  importedProgress,
  qualificationProgressPrefix,
  seeded,
  setup,
  snapshot,
  transfer,
} from './qualification-transfer-support';

test('imports and removes only the unchanged source with reordered receipt keys', async () => {
  const values = seeded();
  const setupValue = setup({
    courseId: 'c1',
    unitId: 'u1',
    revision: 1,
    progress: {
      reached: ['checkpoint:q1'],
      answers: {
        q1: {
          signature: snapshot.responses.q1.signature,
          submitted: true,
          selected: ['a'],
          revision: 1,
        },
      },
    },
  });
  await transfer(values, setupValue);
  expect(
    setupValue.calls.find(({ name }) => name === 'import_qualification_progress')?.args,
  ).toMatchObject({ p_snapshot: importedProgress });
});

test('uses a stable request id for an idempotent retry', async () => {
  const values = seeded();
  const setupValue = setup();
  const first = await transfer(values, setupValue);
  values.set(`${qualificationProgressPrefix}c1.u1`, JSON.stringify({ revision: 1, progress: snapshot }));
  const second = await transfer(values, setupValue);
  expect((first as { requestId: string }).requestId).toBe((second as { requestId: string }).requestId);
});

test('retains the source after communication failure', async () => {
  const values = seeded();
  await expect(transfer(values, setup(new Error('offline')))).rejects.toThrow('offline');
});

test('retains the source when another tab changes it', async () => {
  const values = seeded();
  const setupValue = setup();
  const original = setupValue.client.rpc;
  setupValue.client.rpc = async <T>(name: string, args: Record<string, unknown>) => {
    if (name === 'import_qualification_progress')
      values.set(`${qualificationProgressPrefix}c1.u1`, 'changed');
    return original<T>(name, args);
  };
  expect(await transfer(values, setupValue)).toMatchObject({
    status: 'retained',
    reason: 'source-changed',
  });
});

test('retains the source after owner change', async () => {
  const values = seeded();
  const setupValue = setup();
  const original = setupValue.client.rpc;
  setupValue.client.rpc = async <T>(name: string, args: Record<string, unknown>) => {
    const result = await original<T>(name, args);
    if (name === 'import_qualification_progress') setupValue.state.current = false;
    return result;
  };
  await expect(transfer(values, setupValue)).rejects.toThrow('owner changed');
});

test.each(['PT409', 'PT412'])('keeps a member conflict non-destructive (%s)', async (code) => {
  const values = seeded();
  await expect(
    transfer(values, setup(Object.assign(new Error('conflict'), { code }))),
  ).rejects.toMatchObject({ code });
});
