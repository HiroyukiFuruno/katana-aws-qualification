import { expect, test } from 'bun:test';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  acquireWriteLock,
  assertUnchanged,
  atomicReplace,
  installWithoutOverwrite,
} from './history-resume-atomic';

async function temporaryDirectory() {
  return mkdtemp(join(tmpdir(), 'kaq-history-atomic-'));
}

test('installs assets without overwriting an existing path', async () => {
  const root = await temporaryDirectory();
  try {
    const temp = new URL('asset.tmp', `file://${root}/`);
    const target = new URL('asset.json', `file://${root}/`);
    await writeFile(temp, 'new');
    await writeFile(target, 'old');
    await expect(installWithoutOverwrite(temp, target)).rejects.toThrow();
    expect(await readFile(target, 'utf8')).toBe('old');
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('records a linked target when temporary cleanup fails', async () => {
  const root = await temporaryDirectory();
  try {
    const temp = new URL('asset.tmp', `file://${root}/`);
    const target = new URL('asset.json', `file://${root}/`);
    await writeFile(temp, 'new');
    await expect(
      installWithoutOverwrite(temp, target, async () => {
        throw new Error('simulated cleanup failure');
      }),
    ).rejects.toThrow('Installed asset cleanup failed');
    expect(await readFile(target, 'utf8')).toBe('new');
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('keeps the index unchanged when the start snapshot is stale', async () => {
  const root = await temporaryDirectory();
  try {
    const index = new URL('index.json', `file://${root}/`);
    await writeFile(index, 'before');
    const snapshot = await readFile(index);
    await writeFile(index, 'changed');
    await expect(assertUnchanged(index, snapshot)).rejects.toThrow('changed during write');
    expect(await readFile(index, 'utf8')).toBe('changed');
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('serializes writers with an exclusive lock and atomically replaces index', async () => {
  const root = await temporaryDirectory();
  try {
    const directory = new URL(`${root}/`, 'file:///');
    await mkdir(directory, { recursive: true });
    const release = await acquireWriteLock(directory);
    await expect(acquireWriteLock(directory)).rejects.toThrow('already locked');
    const index = new URL('index.json', directory);
    await writeFile(index, 'old');
    await atomicReplace(index, new TextEncoder().encode('new'));
    expect(await readFile(index, 'utf8')).toBe('new');
    await release();
    const secondRelease = await acquireWriteLock(directory);
    await secondRelease();
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('fails safely on a lock left by a dead writer', async () => {
  const root = await temporaryDirectory();
  try {
    const directory = new URL(`${root}/`, 'file:///');
    await mkdir(directory, { recursive: true });
    await writeFile(new URL('.history-resume.lock', directory), '2147483647\n');
    await expect(acquireWriteLock(directory)).rejects.toThrow('remove');
    expect(await readFile(new URL('.history-resume.lock', directory), 'utf8')).toBe('2147483647\n');
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('two stale-lock observers both fail without moving the lock', async () => {
  const root = await temporaryDirectory();
  try {
    const directory = new URL(`${root}/`, 'file:///');
    await mkdir(directory, { recursive: true });
    const lock = new URL('.history-resume.lock', directory);
    await writeFile(lock, '2147483647\n');
    const results = await Promise.allSettled([acquireWriteLock(directory), acquireWriteLock(directory)]);
    expect(results.every((result) => result.status === 'rejected')).toBe(true);
    expect(await readFile(lock, 'utf8')).toBe('2147483647\n');
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('cleans an owned lock when PID write fails and exposes cleanup errors', async () => {
  const root = await temporaryDirectory();
  try {
    const directory = new URL(`${root}/`, 'file:///');
    await mkdir(directory, { recursive: true });
    const cleanupError = new Error('simulated lock cleanup failure');
    let caught: unknown;
    try {
      await acquireWriteLock(
        directory,
        async () => {
          throw new Error('simulated PID write failure');
        },
        async () => {
          throw cleanupError;
        },
      );
    } catch (error) {
      caught = error;
    }
    expect(caught).toBeInstanceOf(AggregateError);
    const errors = (caught as AggregateError).errors;
    expect(
      errors.some((item) => item instanceof Error && item.message === 'simulated PID write failure'),
    ).toBe(true);
    expect(errors.some((item) => item === cleanupError)).toBe(true);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
