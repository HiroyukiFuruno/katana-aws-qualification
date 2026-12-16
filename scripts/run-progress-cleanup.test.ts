import { expect, test } from 'bun:test';
import { chmodSync, existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { cleanupProgress, progressFailureExitCode } from './run-progress-cleanup';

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

test('log collection failure still runs down and marks cleanup failed', () => {
  const root = mkdtempSync(join(tmpdir(), 'kaq-progress-cleanup-'));
  const marker = join(root, 'down-called');
  const docker = join(root, 'docker');
  const logFile = join(root, 'integration.log');
  writeFileSync(
    docker,
    '#!/bin/sh\ncase "$*" in\n  *" logs "*) exit 7;;\n  *" down "*) touch "$MARKER"; exit 0;;\nesac\n',
  );
  chmodSync(docker, 0o755);
  const originalPath = process.env.PATH;
  process.env.PATH = `${root}:${originalPath ?? ''}`;
  process.env.MARKER = marker;
  try {
    expect(cleanupProgress(undefined, ['compose', '-f', 'fixture.yml'], logFile)).toBe(true);
    expect(existsSync(marker)).toBe(true);
  } finally {
    process.env.PATH = originalPath;
    delete process.env.MARKER;
    rmSync(root, { recursive: true, force: true });
  }
});
