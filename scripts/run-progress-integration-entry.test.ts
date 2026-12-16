import { expect, test } from 'bun:test';
import { createServer } from 'node:net';
import { allocateFreePort, createDockerBindFailureTracker } from './run-progress-integration-entry';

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

test('retains an initial Docker bind failure after later cleanup output', () => {
  const tracker = createDockerBindFailureTracker();
  tracker.push(
    'Error response from daemon: failed to set up container networking: Bind for 0.0.0.0:54430 failed: port is already allocated',
  );
  expect(tracker.matched).toBe(true);
  tracker.push('x'.repeat(4096));
  expect(tracker.matched).toBe(true);
});

test('detects a Docker bind error split across output chunks', () => {
  const tracker = createDockerBindFailureTracker();
  tracker.push('Error response from daemon: failed to set up container net');
  expect(tracker.matched).toBe(false);
  tracker.push('working: Bind for 0.0.0.0:54430 failed: port is already allocated');
  expect(tracker.matched).toBe(true);
});
