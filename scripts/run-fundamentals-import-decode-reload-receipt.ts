import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  psql,
  run,
  startCandidateDatabase,
  stopCandidateDatabase,
} from './current-candidate-integration-shared.ts';
import { currentFundamentalsCatalogMigrations } from './data-migrations';

const test = resolve(import.meta.dir, 'fundamentals-import-decode-reload-receipt.test.ts');
const migration = '202612050006_fundamentals_progress_current_candidate.sql';
const migrations = [migration, ...currentFundamentalsCatalogMigrations];

function fingerprint(file: string) {
  const bytes = readFileSync(resolve(import.meta.dir, '../supabase/migrations', file));
  return { file, sha256: createHash('sha256').update(bytes).digest('hex'), bytes: bytes.byteLength };
}
const inputs = migrations.map(fingerprint);
console.log(JSON.stringify({ migrations: inputs }));
try {
  await startCandidateDatabase(migrations);
  for (const input of inputs) {
    const applied = fingerprint(input.file);
    if (applied.sha256 !== input.sha256 || applied.bytes !== input.bytes) {
      throw new Error(`Migration changed while starting database: ${input.file}`);
    }
  }
  psql('drop table if exists public.fundamentals_unit_progress;');
  run('bun', ['test', test]);
  console.log('fundamentals import decode/reload/receipt integration passed');
} finally {
  stopCandidateDatabase();
}
