import { spawnSync } from 'node:child_process';
import { ProgressApiError } from '../src/progress/api';
import type { ProgressRpcClient } from '../src/progress/types';
import { requestAsRole } from '../test/data/rest-client';
import { env, run, compose as sharedCompose } from './current-candidate-integration-shared';
import { userId } from './current-candidate-member-fixture';

const repo = process.env.KAQ_PRODUCTION_SCHEMA_REPO;
if (!repo?.startsWith('/')) throw new Error('KAQ_PRODUCTION_SCHEMA_REPO is required');
const compose = ['compose', '-f', `${repo}/test/data/compose.yml`];

export function psql(sql: string) {
  const result = spawnSync(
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
    { input: sql, encoding: 'utf8', env },
  );
  if (result.status !== 0) throw new Error(result.stderr || 'candidate integration SQL failed');
}

export function psqlAsDatabaseOwner(input: string, grantSql?: string) {
  run('docker', [
    ...sharedCompose,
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
    `alter role postgres login superuser${grantSql ? `; ${grantSql}` : ''}`,
  ]);
  run(
    'docker',
    [
      ...sharedCompose,
      'exec',
      '-T',
      'database',
      'psql',
      '-v',
      'ON_ERROR_STOP=1',
      '-U',
      'postgres',
      '-d',
      'kaq_data',
      '-f',
      '-',
    ],
    input,
  );
}

export async function rpc<T>(name: string, args: Record<string, unknown>, subject = userId): Promise<T> {
  const response = await requestAsRole(`/rpc/${name}`, 'authenticated', subject, {
    method: 'POST',
    body: args,
  });
  if (!response.ok) {
    const body: unknown = await response
      .clone()
      .json()
      .catch(() => null);
    const code =
      body && typeof body === 'object' && 'code' in body && typeof body.code === 'string'
        ? body.code
        : null;
    const error = new ProgressApiError(response.status, code);
    error.message = `${name}: ${response.status} ${await response.text()}`;
    throw error;
  }
  return (await response.json()) as T;
}

export function createCandidateRpcClient(): ProgressRpcClient {
  return {
    rpc,
    async select() {
      throw new Error('candidate repository does not use direct selects');
    },
  };
}
