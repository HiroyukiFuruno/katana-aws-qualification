import { expect, test } from 'bun:test';
import { mkdir, mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { acquireWriteLock } from './history-resume-atomic';

test('propagates the original PID write EIO and removes the owned lock', async () => {
  const root = await mkdtemp(join(tmpdir(), 'kaq-history-lock-error-'));
  try {
    const directory = new URL(`${root}/`, 'file:///');
    await mkdir(directory, { recursive: true });
    const error = Object.assign(new Error('simulated PID write I/O error'), { code: 'EIO' });

    let caught: unknown;
    try {
      await acquireWriteLock(directory, async () => {
        throw error;
      });
    } catch (value) {
      caught = value;
    }

    expect(caught).toBe(error);
    expect((caught as NodeJS.ErrnoException).code).toBe('EIO');
    await expect(readFile(new URL('.history-resume.lock', directory))).rejects.toMatchObject({
      code: 'ENOENT',
    });
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
