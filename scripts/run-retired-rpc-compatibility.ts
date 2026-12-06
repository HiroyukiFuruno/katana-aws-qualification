import { resolve } from 'node:path';
import {
  run,
  startCandidateDatabase,
  stopCandidateDatabase,
} from './current-candidate-integration-shared';

const test = resolve(import.meta.dir, 'verify-retired-rpc-compatibility.ts');
try {
  await startCandidateDatabase(['202612050006_fundamentals_progress_current_candidate.sql']);
  run('bun', [test]);
} finally {
  stopCandidateDatabase();
}
