import { expect, test } from 'bun:test';
import { classifyProgressArgs, progressEnvironmentForArgs } from './progress-playwright-suites';

test('classifies grep values as options rather than test paths', () => {
  expect(classifyProgressArgs(['--grep', 'archived'])).toEqual({
    shard: undefined,
    shouldRunFixtures: false,
  });
  expect(classifyProgressArgs(['--grep=archived'])).toEqual({
    shard: undefined,
    shouldRunFixtures: false,
  });
});

test('recognizes both shard spellings without treating the shard value as a path', () => {
  expect(classifyProgressArgs(['--shard=1/3'])).toEqual({
    shard: '1/3',
    shouldRunFixtures: true,
  });
  expect(classifyProgressArgs(['--shard', '1/3'])).toEqual({
    shard: '1/3',
    shouldRunFixtures: true,
  });
  expect(classifyProgressArgs(['--shard=2/3'])).toEqual({
    shard: '2/3',
    shouldRunFixtures: true,
  });
});

test('runs fixtures only for an empty argument list or shard-only invocation', () => {
  expect(classifyProgressArgs([])).toEqual({
    shard: undefined,
    shouldRunFixtures: true,
  });
  expect(classifyProgressArgs(['--shard', '1/3', '--grep', 'archived']).shouldRunFixtures).toBe(false);
});

test('keeps explicit test paths separate from Playwright options', () => {
  expect(classifyProgressArgs(['--grep', 'archived', 'test/progress/example.pw.ts'])).toEqual({
    shard: undefined,
    shouldRunFixtures: false,
  });
});

test('uses the normal environment for grep and the matching fixture for explicit fixture paths', () => {
  expect(progressEnvironmentForArgs(['--grep', 'archived'])).toMatchObject({
    KAQ_PROGRESS_FIXTURE: '',
    KAQ_PROGRESS_RUN: 'normal',
  });
  expect(
    progressEnvironmentForArgs(['test/progress/fundamentals-archived-index-missing.pw.ts']),
  ).toMatchObject({
    KAQ_PROGRESS_FIXTURE: 'archived-index-missing',
    KAQ_PROGRESS_RUN: '',
  });
});
