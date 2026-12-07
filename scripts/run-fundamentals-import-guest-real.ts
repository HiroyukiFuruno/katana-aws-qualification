import { resolve } from 'node:path';
import {
  run,
  startCandidateDatabase,
  stopCandidateDatabase,
} from './current-candidate-integration-shared.ts';

import { currentFundamentalsCatalogMigrations } from './data-migrations';

const migration = '202612050006_fundamentals_progress_current_candidate.sql';
const test = resolve(import.meta.dir, 'fundamentals-import-guest-real.test.ts');
const schemaRepo = process.env.KAQ_PRODUCTION_SCHEMA_REPO;
if (!schemaRepo) throw new Error('KAQ_PRODUCTION_SCHEMA_REPO is required');
try {
  await startCandidateDatabase([migration, ...currentFundamentalsCatalogMigrations]);
  run(
    'docker',
    [
      ...['compose', '-f', resolve(schemaRepo, 'test/data/compose.yml')],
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
    'drop table if exists public.fundamentals_unit_progress;',
  );
  run('bun', ['test', test]);
  console.log('real importGuestLesson active-final integration passed');
} finally {
  stopCandidateDatabase();
}
