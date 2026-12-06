import { expect, test } from 'bun:test';
import { createAsyncSubmissionGuard } from '../src/asyncSubmissionGuard';

test('shares an in-flight submission for the same session object', async () => {
  const guard = createAsyncSubmissionGuard<object, string>();
  const session = {};
  let calls = 0;
  let resolve: ((value: string) => void) | undefined;
  const operation = () => {
    calls += 1;
    return new Promise<string>((done) => {
      resolve = done;
    });
  };

  const first = guard.run(session, operation);
  const second = guard.run(session, operation);
  expect(second).toBe(first);
  expect(calls).toBe(1);
  resolve?.('saved');
  await expect(first).resolves.toBe('saved');
  await expect(guard.run(session, () => 'saved again')).resolves.toBe('saved again');
  expect(calls).toBe(1);
});

test('does not share submissions between sessions and releases rejected work', async () => {
  const guard = createAsyncSubmissionGuard<object, string>();
  const firstSession = {};
  const secondSession = {};
  await expect(guard.run(firstSession, () => Promise.reject(new Error('failed')))).rejects.toThrow(
    'failed',
  );
  await expect(guard.run(firstSession, () => 'retry')).resolves.toBe('retry');
  await expect(guard.run(secondSession, () => 'other')).resolves.toBe('other');
});
