import { spawnSync } from 'node:child_process';

export function verifyExamHistoryRead(userA: string, userB: string) {
  const result = spawnSync(
    'docker',
    [
      'compose',
      '-f',
      'test/data/compose.yml',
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
      '-v',
      `user_a=${userA}`,
      '-v',
      `user_b=${userB}`,
      '-f',
      '/verification/verify-exam-history-read.sql',
    ],
    { stdio: 'inherit' },
  );
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`exam history verification failed: ${result.status}`);
}
