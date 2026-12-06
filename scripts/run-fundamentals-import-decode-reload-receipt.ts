import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  psql,
  run,
  startCandidateDatabase,
  stopCandidateDatabase,
} from './current-candidate-integration-shared.ts';

const test = resolve(import.meta.dir, 'fundamentals-import-decode-reload-receipt.test.ts');
const migration = '202612050006_fundamentals_progress_current_candidate.sql';
const migrationPath = resolve(import.meta.dir, '../supabase/migrations', migration);
const migrationBytes = readFileSync(migrationPath);
const migrationSha256 = createHash('sha256').update(migrationBytes).digest('hex');
const migrationFingerprint = () => {
  const current = readFileSync(migrationPath);
  return {
    sha256: createHash('sha256').update(current).digest('hex'),
    bytes: current.byteLength,
  };
};
console.log(JSON.stringify({ migration, migrationSha256, migrationBytes: migrationBytes.byteLength }));
try {
  await startCandidateDatabase([migration]);
  const appliedInput = migrationFingerprint();
  if (appliedInput.sha256 !== migrationSha256 || appliedInput.bytes !== migrationBytes.byteLength) {
    throw new Error(
      `migration changed while starting database: expected ${migrationSha256}/${migrationBytes.byteLength}, got ${appliedInput.sha256}/${appliedInput.bytes}`,
    );
  }
  psql('drop table if exists public.fundamentals_unit_progress;');
  run('bun', ['test', test]);
  console.log('fundamentals import decode/reload/receipt integration passed');
} finally {
  stopCandidateDatabase();
}
