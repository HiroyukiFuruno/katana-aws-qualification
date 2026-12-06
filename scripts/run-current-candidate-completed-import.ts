import { resolve } from 'node:path';
import {
  productionRepo,
  psql,
  run,
  startCandidateDatabase,
  stopCandidateDatabase,
} from './current-candidate-integration-shared.ts';
import { setupSql } from './current-candidate-member-fixture';

const test = resolve(import.meta.dir, 'verify-current-candidate-completed-import.ts');
try {
  await startCandidateDatabase(['202612050006_fundamentals_progress_current_candidate.sql']);
  psql(`${setupSql}\ndrop table public.fundamentals_unit_progress;`);
  run('bun', [test]);
  console.log(`current candidate completed import integration: ${productionRepo}`);
} finally {
  stopCandidateDatabase();
}
