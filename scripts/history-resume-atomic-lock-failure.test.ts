import { expect, test } from 'bun:test';
import { mkdir, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { acquireWriteLock } from './history-resume-atomic';

test('preserves the original PID write error when cleanup succeeds', async () => {
  const root = await mkdtemp(join(tmpdir(), 'kaq-history-lock-'));
  try {
    const directory = new URL(`${root}/`, 'file:///');
    await mkdir(directory, { recursive: true });
    const original = Object.assign(new Error('simulated PID write failure'), { code: 'EIO' });
    let caught: unknown;
    try {
      await acquireWriteLock(directory, async () => {
        throw original;
      });
    } catch (error) {
      caught = error;
    }
    expect(caught).toBe(original);
    expect((caught as NodeJS.ErrnoException).code).toBe('EIO');
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
