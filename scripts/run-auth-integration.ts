import { spawnSync } from 'node:child_process';
import { appendFileSync, chmodSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const compose = ['compose', '-f', 'test/auth/compose.yml'];
const runnerResults = 'auth-runner-results';
const integrationLog = `${runnerResults}/deletion-integration.log`;

function run(command: string, args: string[], logFile?: string, input?: string) {
  const result = spawnSync(
    command,
    args,
    logFile ? { encoding: 'utf8', input } : { stdio: 'inherit', input },
  );
  if (logFile) {
    const output = `${result.stdout ?? ''}${result.stderr ?? ''}`;
    appendFileSync(logFile, output);
    process.stdout.write(output);
  }
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${command} failed: ${result.status}`);
}

try {
  mkdirSync(runnerResults, { recursive: true });
  mkdirSync('test-results/auth/tls', { recursive: true });
  writeFileSync(integrationLog, '');
  run('openssl', [
    'req',
    '-x509',
    '-newkey',
    'rsa:2048',
    '-nodes',
    '-keyout',
    'test-results/auth/tls/server.key',
    '-out',
    'test-results/auth/tls/server.crt',
    '-days',
    '2',
    '-subj',
    '/CN=kaq-idp',
    '-addext',
    'subjectAltName=DNS:kaq-idp,DNS:localhost,IP:127.0.0.1',
    '-addext',
    'basicConstraints=critical,CA:TRUE',
  ]);
  // CIの非root IdPからも、毎回生成するテスト専用鍵を読み取れるようにする。
  chmodSync('test-results/auth/tls/server.key', 0o644);
  try {
    run('docker', [...compose, 'up', '-d', '--wait', '--wait-timeout', '60']);
    const fixtureMigrations = [
      'supabase/migrations/202611200001_learning_schema.sql',
      'supabase/migrations/202611200002_learning_writes.sql',
      'supabase/migrations/202611210003_dashboard_settings.sql',
      'supabase/migrations/202611220005_site_preferences.sql',
      'supabase/migrations/202612050004_terms_acceptances.sql',
    ];
    const termsSql = fixtureMigrations.map((path) => readFileSync(path, 'utf8')).join('\n');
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
        'kaq_auth',
        '-f',
        '-',
      ],
      integrationLog,
      `${termsSql}\nNOTIFY pgrst, 'reload schema';\n`,
    );
  } catch (error) {
    spawnSync('docker', [...compose, 'logs', '--no-color', 'kaq-idp'], { stdio: 'inherit' });
    throw error;
  }
  run('bunx', ['playwright', 'test', ...process.argv.slice(2)], integrationLog);
} finally {
  mkdirSync(runnerResults, { recursive: true });
  const logs = spawnSync('docker', [...compose, 'logs', '--no-color'], { encoding: 'utf8' });
  writeFileSync(`${runnerResults}/services.log`, logs.stdout + logs.stderr);
  run('docker', [...compose, 'down']);
}
