import { spawn, spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fixtureKey } from '../test/progress/settings';
import {
  env,
  productionRepo,
  psql,
  startCandidateDatabase,
  stopCandidateDatabase,
} from './current-candidate-integration-shared.ts';

const fixedUserId = '78787878-7878-4787-8787-787878787878';
const sql = (name: string) => readFileSync(resolve(import.meta.dir, `../test/data/${name}`), 'utf8');
let gateway: ReturnType<typeof spawn> | undefined;
try {
  await startCandidateDatabase([
    '202612050006_fundamentals_progress_current_candidate.sql',
    '202612050007_fundamentals_progress_cutover_guard.sql',
  ]);
  const signup = await fetch(`http://127.0.0.1:${env.KAQ_DATA_AUTH_PORT ?? '54430'}/signup`, {
    method: 'POST',
    headers: { apikey: fixtureKey('anon'), 'content-type': 'application/json' },
    body: JSON.stringify({
      email: `retirement-${crypto.randomUUID()}@example.test`,
      password: 'integration-password-123',
    }),
  });
  if (!signup.ok) throw new Error(`retirement fixture signup failed: ${signup.status}`);
  const signupValue = (await signup.json()) as {
    access_token?: string;
    refresh_token?: string;
    user?: { id?: string };
  };
  const browserUserId = signupValue.user?.id;
  if (!browserUserId || !signupValue.access_token || !signupValue.refresh_token)
    throw new Error('retirement fixture signup did not return a session');
  const cutoverSql = sql('verify-fundamentals-progress-cutover-guard.sql')
    .replaceAll(fixedUserId, browserUserId)
    .replace(
      /(insert into auth\.users\(id, email\)\s*values\s*\([^;]+\));/g,
      '$1 on conflict (id) do nothing;',
    );
  psql(cutoverSql);
  psql(
    sql('verify-fundamentals-progress-retirement-browser-seed.sql').replaceAll(
      fixedUserId,
      browserUserId,
    ),
  );
  psql(sql('verify-fundamentals-progress-retirement.sql').replaceAll(fixedUserId, browserUserId));
  const browserEnv = {
    ...env,
    KAQ_DATA_AUTH_PORT: process.env.KAQ_DATA_AUTH_PORT ?? '54584',
    KAQ_DATA_REST_PORT: process.env.KAQ_DATA_REST_PORT ?? '54585',
    KAQ_PROGRESS_GATEWAY_PORT: process.env.KAQ_PROGRESS_GATEWAY_PORT ?? '54586',
    KAQ_PROGRESS_APP_PORT: process.env.KAQ_PROGRESS_APP_PORT ?? '54587',
    KAQ_RETIREMENT_USER_ID: browserUserId,
    KAQ_RETIREMENT_ACCESS_TOKEN: signupValue.access_token,
    KAQ_RETIREMENT_REFRESH_TOKEN: signupValue.refresh_token,
    VITE_FUNDAMENTALS_CURRENT_CANDIDATE: 'true',
  };
  gateway = spawn('bun', ['scripts/run-progress-integration.ts', 'gateway'], {
    cwd: productionRepo,
    env: browserEnv,
    stdio: 'inherit',
  });
  await Bun.sleep(1000);
  const result = spawnSync(
    'bunx',
    [
      'playwright',
      'test',
      '--config=playwright.progress.config.ts',
      'test/progress/fundamentals-retired-progress.pw.ts',
    ],
    {
      cwd: productionRepo,
      env: {
        ...browserEnv,
        VITE_SUPABASE_URL: `http://127.0.0.1:${browserEnv.KAQ_PROGRESS_GATEWAY_PORT}`,
        VITE_SUPABASE_PUBLISHABLE_KEY: fixtureKey('anon'),
      },
      stdio: 'inherit',
    },
  );
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`retirement browser test failed: ${result.status}`);
} finally {
  gateway?.kill('SIGTERM');
  stopCandidateDatabase();
}
