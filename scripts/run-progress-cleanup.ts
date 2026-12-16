import { type ChildProcess, spawnSync } from 'node:child_process';
import { appendFileSync } from 'node:fs';

export function cleanupProgress(gateway: ChildProcess | undefined, compose: string[], logFile: string) {
  let failed = false;
  gateway?.kill('SIGTERM');
  const logs = spawnSync('docker', [...compose, 'logs', '--no-color'], { encoding: 'utf8' });
  appendFileSync(logFile, `${logs.stdout ?? ''}${logs.stderr ?? ''}`);
  const result = spawnSync('docker', [...compose, 'down', '--volumes', '--remove-orphans'], {
    encoding: 'utf8',
  });
  if (result.error || result.status !== 0) {
    failed = true;
    process.exitCode = 1;
    console.error(result.error ?? `cleanup failed: ${result.status}`);
  } else {
    process.stdout.write(`${result.stdout ?? ''}${result.stderr ?? ''}`);
  }
  return failed;
}

export function progressFailureExitCode(
  failure: unknown,
  currentExitCode: number | undefined,
  retryableExitCode: number,
  cleanupFailed: boolean,
) {
  if (cleanupFailed) return 1;
  if (failure && currentExitCode === retryableExitCode) return retryableExitCode;
  return undefined;
}

export function finishProgressFailure(
  failure: unknown,
  retryableExitCode: number,
  cleanupFailed: boolean,
) {
  if (!failure && !cleanupFailed) return;
  const exitCode = progressFailureExitCode(failure, process.exitCode, retryableExitCode, cleanupFailed);
  if (exitCode !== undefined) process.exit(exitCode);
  throw failure;
}
