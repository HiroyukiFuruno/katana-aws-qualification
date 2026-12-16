import { expect, test } from 'bun:test';
import { createServer } from 'node:net';
import { isRetryableInitialDockerBindFailure, retryableDockerBindExitCode } from './progress-bind';
import { allocateFreePort } from './run-progress-integration-entry';

test('allocates a real loopback port distinct from an occupied listener', async () => {
  const holder = createServer();
  await new Promise<void>((resolve) => holder.listen({ host: '127.0.0.1', port: 0 }, resolve));
  const address = holder.address();
  if (!address || typeof address === 'string') throw new Error('test holder did not bind');
  try {
    const port = await allocateFreePort();
    expect(port).not.toBe(address.port);
    expect(port).toBeGreaterThan(0);
  } finally {
    await new Promise<void>((resolve, reject) =>
      holder.close((error) => (error ? reject(error) : resolve())),
    );
  }
});

test('retries only an initial database/auth compose bind failure', () => {
  const args = ['compose', '-f', 'test/data/compose.yml', 'up', '-d', '--wait', 'database', 'auth'];
  const output = 'Bind for 0.0.0.0:54430 failed: port is already allocated';
  expect(isRetryableInitialDockerBindFailure('docker', args, output)).toBe(true);
  expect(retryableDockerBindExitCode).toBe(75);
  expect(isRetryableInitialDockerBindFailure('bunx', ['playwright', 'test'], output)).toBe(false);
  expect(isRetryableInitialDockerBindFailure('docker', ['compose', 'logs'], output)).toBe(false);
});
