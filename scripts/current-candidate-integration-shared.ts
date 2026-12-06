import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const productionRepoInput = process.env.KAQ_PRODUCTION_SCHEMA_REPO;
if (!productionRepoInput?.startsWith('/')) throw new Error('KAQ_PRODUCTION_SCHEMA_REPO is required');
export const productionRepo = resolve(productionRepoInput);
export const compose = ['compose', '-f', resolve(productionRepo, 'test/data/compose.yml')];
export const env: NodeJS.ProcessEnv = {
  ...process.env,
  COMPOSE_PROJECT_NAME: process.env.COMPOSE_PROJECT_NAME ?? 'kaq-history-migration-207-candidate',
};
const migrationRoot = resolve(import.meta.dir, '../supabase/migrations');

export function run(command: string, args: string[], input?: string) {
  const result = spawnSync(command, args, {
    cwd: productionRepo,
    env,
    input,
    stdio: input ? ['pipe', 'inherit', 'inherit'] : 'inherit',
  });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${command} failed: ${result.status}`);
}

export function psql(input: string) {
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
      '-',
    ],
    input,
  );
}

export async function startCandidateDatabase(files: readonly string[]) {
  const ledger = await import(pathToFileURL(resolve(productionRepo, 'scripts/data-migrations.ts')).href);
  const migrations = ledger.dataMigrations as readonly string[];
  const shadow = '202612050003_fundamentals_progress_shadow.sql';
  const shadowIndex = migrations.indexOf(shadow);
  if (shadowIndex < 0) throw new Error('production ledger does not contain 003');
  if (
    migrations.some(
      (name) =>
        name.includes('fundamentals_progress_shadow_proto') ||
        name.includes('fundamentals_progress_current_proto'),
    )
  )
    throw new Error('prototype migration appeared in production ledger');
  run('docker', [...compose, 'up', '-d', '--wait', 'database', 'auth']);
  for (const migration of migrations.slice(0, shadowIndex))
    run('docker', [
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
    ]);
  for (const file of [shadow, ...files]) psql(readFileSync(resolve(migrationRoot, file), 'utf8'));
  run('docker', [...compose, 'up', '-d', '--wait', 'rest']);
  const restPort = env.KAQ_DATA_REST_PORT ?? '54431';
  const deadline = Date.now() + 30_000;
  while (Date.now() < deadline) {
    try {
      if ((await fetch(`http://127.0.0.1:${restPort}/`)).ok) return;
    } catch {}
    await Bun.sleep(200);
  }
  throw new Error('PostgREST did not become ready.');
}

export function stopCandidateDatabase() {
  run('docker', [...compose, 'down', '--volumes']);
}
