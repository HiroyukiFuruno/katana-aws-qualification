import { expect, test } from 'bun:test';
import { createAsyncSubmissionGuard } from '../src/asyncSubmissionGuard';

test('shares an in-flight submission for the same stable answer key', async () => {
  const guard = createAsyncSubmissionGuard<string, string>();
  const answerKey = 'study:["q1",1]:0';
  let calls = 0;
  let resolve: ((value: string) => void) | undefined;
  const operation = () => {
    calls += 1;
    return new Promise<string>((done) => {
      resolve = done;
    });
  };

  const first = guard.run(answerKey, operation);
  const second = guard.run(answerKey, operation);
  expect(second).toBe(first);
  expect(calls).toBe(1);
  resolve?.('saved');
  await expect(first).resolves.toBe('saved');
  await expect(guard.run(answerKey, () => 'saved again')).resolves.toBe('saved again');
  expect(calls).toBe(1);
});

test('does not share submissions between answer keys and releases rejected work', async () => {
  const guard = createAsyncSubmissionGuard<string, string>();
  const firstKey = 'study:["q1",1]:0';
  const secondKey = 'study:["q1",1]:1';
  await expect(guard.run(firstKey, () => Promise.reject(new Error('failed')))).rejects.toThrow('failed');
  await expect(guard.run(firstKey, () => 'retry')).resolves.toBe('retry');
  await expect(guard.run(secondKey, () => 'other')).resolves.toBe('other');
});
