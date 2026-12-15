import { spawnSync } from 'node:child_process';
import { createSessions, verifyPostgrest, waitForRest } from '../test/data/rest-client.ts';
import { verifyAssessmentPresentationPostgrest } from '../test/data/verify-assessment-presentation-rest.ts';
import { verifyCertificationMilestonesPostgrest } from '../test/data/verify-certification-milestones-rest.ts';
import { verifyConcurrentRevisions } from '../test/data/verify-concurrency.ts';
import { verifyDashboardPostgrest } from '../test/data/verify-dashboard-rest.ts';
import { verifyExamHistoryRead } from '../test/data/verify-exam-history.ts';
import { verifyFundamentalsShadowAdminRest } from '../test/data/verify-fundamentals-shadow-admin-rest.ts';
import { verifyLearningPlanTrackingPostgrest } from '../test/data/verify-learning-plan-tracking-rest.ts';
import { verifyLearningPlansPostgrest } from '../test/data/verify-learning-plans-rest.ts';
import { verifyMilestoneClient } from '../test/data/verify-milestone-client.ts';
import { verifySitePreferencesPostgrest } from '../test/data/verify-site-preferences-rest.ts';
import { dataMigrations } from './data-migrations.ts';

const compose = ['compose', '-f', 'test/data/compose.yml'];
function run(command: string, args: string[]) {
  const result = spawnSync(command, args, { stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${command} failed: ${result.status}`);
}
function psql(userA: string, userB: string) {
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
    '-v',
    `user_a=${userA}`,
    '-v',
    `user_b=${userB}`,
    '-f',
    '/verification/verify.sql',
    '-f',
    '/verification/verify-exam-clock.sql',
    '-f',
    '/verification/verify-presentation.sql',
    '-f',
    '/verification/verify-cascade.sql',
    '-f',
    '/verification/verify-fundamentals.sql',
    '-f',
    '/verification/verify-fundamentals-import.sql',
    '-f',
    '/verification/verify-fundamentals-progress-shadow-formal.sql',
    '-f',
    '/verification/verify-fundamentals-progress-shadow-formal-concurrency.sql',
    '-f',
    '/verification/verify-dashboard.sql',
    '-f',
    '/verification/verify-site-preferences.sql',
    '-f',
    '/verification/verify-certification-milestones.sql',
    '-f',
    '/verification/verify-milestone-dashboard.sql',
    '-f',
    '/verification/verify-learning-plan-rollback.sql',
    '-f',
    '/verification/verify-calendar-connections.sql',
    '-f',
    '/verification/verify-qualification-progress.sql',
    '-f',
    '/verification/verify-qualification-transfer.sql',
  ]);
}
function psqlCutoverGuardAsDatabaseOwner() {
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
    '-c',
    'alter role postgres login superuser',
  ]);
  run('docker', [
    ...compose,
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
    '/verification/verify-fundamentals-progress-cutover-guard.sql',
  ]);
}
function applyMigrations(migrations: readonly string[]) {
  for (const migration of migrations) {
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
      migration.startsWith('/') ? migration : `/migrations/${migration}`,
    ]);
  }
}
try {
  run('docker', [...compose, 'up', '-d', '--wait', 'database', 'auth']);
  const cleanupMigration = '202612070003_fundamentals_progress_shadow_audit_cleanup.sql';
  const cleanupIndex = dataMigrations.indexOf(cleanupMigration);
  if (cleanupIndex < 0) throw new Error('Cleanup migration is missing from the data ledger');
  // 履歴監査は旧関数が存在する段階で実行し、最後にcleanupを適用する。
  applyMigrations(dataMigrations.slice(0, cleanupIndex));
  run('docker', [...compose, 'up', '-d', 'rest']);
  await waitForRest();
  const [first, second] = await createSessions();
  psql(first.user.id, second.user.id);
  psqlCutoverGuardAsDatabaseOwner();
  await verifyPostgrest(first, second);
  await verifyConcurrentRevisions(second.user.id);
  await verifyDashboardPostgrest();
  await verifySitePreferencesPostgrest();
  await verifyAssessmentPresentationPostgrest();
  await verifyCertificationMilestonesPostgrest();
  await verifyLearningPlansPostgrest();
  await verifyLearningPlanTrackingPostgrest();
  await verifyMilestoneClient();
  await verifyFundamentalsShadowAdminRest();
  applyMigrations([...dataMigrations.slice(cleanupIndex), '/verification/verify-unit-scope.sql']);
  const [examUserA, examUserB] = await createSessions();
  verifyExamHistoryRead(examUserA.user.id, examUserB.user.id);
} finally {
  run('docker', [...compose, 'down', '--volumes']);
}
