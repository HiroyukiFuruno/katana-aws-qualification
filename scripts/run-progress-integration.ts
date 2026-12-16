import { spawn, spawnSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { appendFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { serveProgressGateway } from '../test/progress/gateway';
import { authOrigin, gatewayOrigin, restOrigin } from '../test/progress/settings';
import { dataMigrations } from './data-migrations.ts';
import { isRetryableInitialDockerBindFailure, retryableDockerBindExitCode } from './progress-bind';
import { requireProgressServices, waitForGateway, waitForRest } from './progress-health';
import { cleanupProgress, finishProgressFailure } from './run-progress-cleanup';

if (process.argv[2] !== 'gateway')
  process.env.COMPOSE_PROJECT_NAME = `k${process.pid}-${randomUUID().slice(0, 2)}`;
const compose = ['compose', '-f', `${resolve(import.meta.dir, '..')}/test/data/compose.yml`];
const logFile = 'test-results/progress/integration.log';
function run(command: string, args: string[], capture = false) {
  const result = spawnSync(command, args, capture ? { encoding: 'utf8' } : { stdio: 'inherit' });
  const output = `${result.stdout ?? ''}${result.stderr ?? ''}`;
  if (capture) {
    appendFileSync(logFile, output);
    process.stdout.write(output);
  }
  if (result.error) throw result.error;
  if (result.status === 0) return;
  if (isRetryableInitialDockerBindFailure(command, args, capture ? output : ''))
    process.exitCode = retryableDockerBindExitCode;
  throw new Error(`${command} failed: ${result.status}`);
}
function applyMigrations() {
  for (const migration of dataMigrations) {
    run(
      'docker',
      [
        ...compose,
        'exec',
        '-T',
        'database',
        'psql',
        '-v',
        'ON_ERROR_STOP=1',
        '-U',
        'supabase_auth_admin',
        '-d',
        'kaq_data',
        '-f',
        `/migrations/${migration}`,
      ],
      true,
    );
  }
  if (
    process.env.VITE_FUNDAMENTALS_CURRENT_CANDIDATE === 'true' &&
    !dataMigrations.includes('202612050006_fundamentals_progress_current_candidate.sql')
  ) {
    run(
      'docker',
      [
        ...compose,
        'exec',
        '-T',
        'database',
        'psql',
        '-v',
        'ON_ERROR_STOP=1',
        '-U',
        'supabase_auth_admin',
        '-d',
        'kaq_data',
        '-f',
        '/migrations/202612050006_fundamentals_progress_current_candidate.sql',
      ],
      true,
    );
  }
}
function verifyNoOrphanedLearningData() {
  run(
    'docker',
    [
      ...compose,
      'exec',
      '-T',
      'database',
      'psql',
      '-v',
      'ON_ERROR_STOP=1',
      '-U',
      'supabase_auth_admin',
      '-d',
      'kaq_data',
      '-c',
      `DO $$ BEGIN
      IF EXISTS (SELECT 1 FROM public.learning_events e LEFT JOIN auth.users u ON u.id = e.user_id WHERE u.id IS NULL)
        OR EXISTS (SELECT 1 FROM public.learning_state s LEFT JOIN auth.users u ON u.id = s.user_id WHERE u.id IS NULL)
        OR EXISTS (SELECT 1 FROM public.roadmap_profiles p LEFT JOIN auth.users u ON u.id = p.user_id WHERE u.id IS NULL)
      THEN RAISE EXCEPTION 'orphaned learning data remains after account deletion'; END IF;
    END $$;`,
    ],
    true,
  );
}
if (process.argv[2] === 'gateway') {
  const server = serveProgressGateway();
  console.log(`progress integration gateway listening on ${server.url}`);
} else {
  mkdirSync('test-results/progress', { recursive: true });
  writeFileSync(logFile, '');
  let gateway: ReturnType<typeof spawn> | undefined, failure: unknown;
  try {
    run('bun', ['test', './scripts/fundamentals-controller-layout.unit.tsx'], true);
    run('docker', [...compose, 'up', '-d', '--wait', 'database', 'auth'], true);
    applyMigrations();
    run('docker', [...compose, 'up', '-d', 'rest'], true);
    await waitForRest(restOrigin);
    await requireProgressServices(authOrigin, restOrigin);
    gateway = spawn('bun', ['scripts/run-progress-integration.ts', 'gateway'], { stdio: 'inherit' });
    await waitForGateway(gatewayOrigin);
    run(
      'bunx',
      ['playwright', 'test', '--config=playwright.progress.config.ts', ...process.argv.slice(2)],
      true,
    );
    verifyNoOrphanedLearningData();
  } catch (error) {
    failure = error;
  } finally {
    const cleanupFailed = cleanupProgress(gateway, compose, logFile);
    finishProgressFailure(failure, retryableDockerBindExitCode, cleanupFailed);
  }
}
