import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  psql,
  startCandidateDatabase,
  stopCandidateDatabase,
} from './current-candidate-integration-shared.ts';

try {
  await startCandidateDatabase([
    '202612050006_fundamentals_progress_current_candidate.sql',
    '202612050007_fundamentals_progress_cutover_guard.sql',
  ]);
  psql(
    readFileSync(
      resolve(import.meta.dir, '../test/data/verify-fundamentals-progress-cutover-guard.sql'),
      'utf8',
    ),
  );
  console.log('current candidate cutover guard integration passed');
} finally {
  stopCandidateDatabase();
}
