import { expect, test } from 'bun:test';
import { resolve } from 'node:path';
import { progressFailureExitCode } from './run-progress-cleanup';

const retryable = 75;

function runExitCode(cleanupFailed: boolean, failure: boolean, currentExitCode: number | undefined) {
  const code = progressFailureExitCode(
    failure ? new Error('failed') : undefined,
    currentExitCode,
    retryable,
    cleanupFailed,
  );
  return code ?? 0;
}

function runChildExitCode(
  cleanupFailed: boolean,
  failure: boolean,
  currentExitCode: number | undefined,
) {
  const modulePath = JSON.stringify(resolve(import.meta.dir, 'run-progress-cleanup.ts'));
  const failureSource = failure ? 'new Error("failed")' : 'undefined';
  const currentSource = currentExitCode === undefined ? 'undefined' : String(currentExitCode);
  const source = `import { progressFailureExitCode } from ${modulePath}; process.exit(progressFailureExitCode(${failureSource}, ${currentSource}, 75, ${cleanupFailed}) ?? 0);`;
  return Bun.spawnSync({ cmd: ['bun', '-e', source], stdout: 'pipe', stderr: 'pipe' }).exitCode;
}

test('cleanup failure overrides retryable bind exit code in a child-process contract', () => {
  expect(runExitCode(true, true, retryable)).toBe(1);
  expect(runChildExitCode(true, true, retryable)).toBe(1);
});

test('cleanup failure after successful work exits 1 in a child-process contract', () => {
  expect(runExitCode(true, false, undefined)).toBe(1);
  expect(runChildExitCode(true, false, undefined)).toBe(1);
});

test('successful cleanup preserves retryable bind exit code', () => {
  expect(runExitCode(false, true, retryable)).toBe(retryable);
});
