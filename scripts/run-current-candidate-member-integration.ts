import { resolve } from 'node:path';
import {
  productionRepo,
  run,
  startCandidateDatabase,
  stopCandidateDatabase,
} from './current-candidate-integration-shared.ts';

const test = resolve(import.meta.dir, 'verify-current-candidate-member-repository.ts');
try {
  await startCandidateDatabase(['202612050006_fundamentals_progress_current_candidate.sql']);
  run('bun', [test]);
  console.log(`current candidate member repository integration: ${productionRepo}`);
} finally {
  stopCandidateDatabase();
}
