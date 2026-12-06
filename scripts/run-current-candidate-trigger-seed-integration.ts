import { resolve } from 'node:path';
import {
  productionRepo,
  run,
  startCandidateDatabase,
  stopCandidateDatabase,
} from './current-candidate-integration-shared.ts';

try {
  await startCandidateDatabase(['202612050006_fundamentals_progress_current_candidate.sql']);
  run('bun', [resolve(import.meta.dir, 'verify-current-candidate-trigger-seed.ts')]);
  console.log(`current candidate trigger seed integration: ${productionRepo}`);
} finally {
  stopCandidateDatabase();
}
