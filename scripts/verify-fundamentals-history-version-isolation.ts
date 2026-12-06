import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  psql,
  startCandidateDatabase,
  stopCandidateDatabase,
} from './current-candidate-integration-shared.ts';

const files = [
  '202612050006_fundamentals_progress_current_candidate.sql',
  '202612050007_fundamentals_progress_cutover_guard.sql',
  '202612050008_fundamentals_progress_retirement.sql',
  '202612050009_fundamentals_progress_attempt_watermarks.sql',
  '202612050010_fundamentals_history_version_isolation.sql',
] as const;

try {
  await startCandidateDatabase(files);
  psql(
    readFileSync(
      resolve(import.meta.dir, '../test/data/verify-fundamentals-history-version-isolation.sql'),
      'utf8',
    ),
  );
  console.log('fundamentals history version isolation regression passed');
} finally {
  stopCandidateDatabase();
}
