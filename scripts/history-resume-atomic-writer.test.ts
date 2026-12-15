import { expect, test } from 'bun:test';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { LegacyFullAsset } from './history-resume-assets';
import { writeAdditionalAssets } from './history-resume-writer';

const tempRoot = () => mkdtemp(join(tmpdir(), 'kaq-history-writer-'));
const asset = () =>
  ({
    contentHash: 'content',
    contentVersion: 'version',
    finalPolicy: {},
    timing: {},
    totalSteps: 0,
    unit: { id: 'fundamentals.fake', title: 'fake' },
    checkpoints: [],
    finalQuestions: [],
    locale: 'ja',
    steps: [],
    unitId: 'fundamentals.fake',
  }) as LegacyFullAsset;

test('reuses identical asset after interrupted index update', async () => {
  const root = await tempRoot();
  try {
    const directory = new URL(`${root}/assets/`, 'file:///');
    await mkdir(directory, { recursive: true });
    const index = new URL('index.json', directory);
    const indexBytes = new TextEncoder().encode('{"schemaVersion":1,"assets":[]}');
    await writeFile(index, indexBytes);
    const options = {
      assets: [asset()],
      directory,
      index,
      initialIndexBytes: indexBytes,
      indexBytes,
      validate: async () => undefined,
    };
    await writeAdditionalAssets(options);
    await writeAdditionalAssets({ ...options, initialIndexBytes: await readFile(index) });
    expect(await readFile(new URL('fake.version.ja.json', directory), 'utf8')).toContain(
      'fundamentals.fake',
    );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('exposes operation and rollback cleanup failures together', async () => {
  const root = await tempRoot();
  try {
    const directory = new URL(`${root}/assets/`, 'file:///');
    await mkdir(directory, { recursive: true });
    const index = new URL('index.json', directory);
    const indexBytes = new TextEncoder().encode('{"schemaVersion":1,"assets":[]}');
    await writeFile(index, indexBytes);
    const cleanupError = new Error('simulated rollback unlink failure');
    let caught: unknown;
    try {
      await writeAdditionalAssets({
        assets: [asset()],
        directory,
        index,
        initialIndexBytes: indexBytes,
        indexBytes,
        validate: async () => {
          throw new Error('simulated validation failure');
        },
        removeFile: async () => {
          throw cleanupError;
        },
      });
    } catch (error) {
      caught = error;
    }
    expect(caught).toBeInstanceOf(AggregateError);
    const errors = (caught as AggregateError).errors;
    expect(
      errors.some((item) => item instanceof Error && item.message === 'simulated validation failure'),
    ).toBe(true);
    expect(errors.some((item) => item === cleanupError)).toBe(true);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
