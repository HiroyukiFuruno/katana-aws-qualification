import { resolve } from 'node:path';
import {
  run,
  startCandidateDatabase,
  stopCandidateDatabase,
} from './current-candidate-integration-shared.ts';

const test = resolve(import.meta.dir, 'verify-current-candidate-failed-final.ts');
try {
  await startCandidateDatabase(['202612050006_fundamentals_progress_current_candidate.sql']);
  run('bun', [test]);
} finally {
  stopCandidateDatabase();
}
