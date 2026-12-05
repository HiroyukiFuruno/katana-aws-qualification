import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const migrationPath = resolve(
  import.meta.dir,
  '../supabase/migrations/202612050006_fundamentals_progress_current_candidate.sql',
);
const legacyImportPath = resolve(
  import.meta.dir,
  '../supabase/migrations/202611200009_fundamentals_guest_import.sql',
);
const migration = readFileSync(migrationPath, 'utf8');
const legacyImport = readFileSync(legacyImportPath, 'utf8');

const sha256 = (value: string) => createHash('sha256').update(value).digest('hex');
const assert = (condition: boolean, message: string) => {
  if (!condition) throw new Error(message);
};

assert(
  !/create\s+(?:temporary|temp)\s+table|create\s+table[^;]*(?:compatibility|fundamentals_unit_progress)|drop\s+table|compatibility\s+table|transaction-local/i.test(
    migration,
  ),
  'DDL compatibility-table implementation remains in candidate migration',
);

const sharedPrivateFunctions = [
  'fundamentals_import_is_correct',
  'fundamentals_import_submission_hash',
  'fundamentals_import_event_hash',
  'fundamentals_import_receipt_matches',
];
for (const name of sharedPrivateFunctions) {
  assert(migration.includes(`public.${name}`), `shared private function is missing: ${name}`);
}

const oldImporter = migration.slice(
  migration.indexOf('create or replace function public.import_fundamentals_unit('),
);
const candidateImporter = migration.slice(
  migration.indexOf('create or replace function public.import_fundamentals_unit_current_candidate('),
);
for (const name of sharedPrivateFunctions) {
  assert(oldImporter.includes(`public.${name}`), `old importer does not use shared function: ${name}`);
  assert(
    candidateImporter.includes(`public.${name}`),
    `candidate importer does not use shared function: ${name}`,
  );
}

const expectedLegacyImportSha = '8b3e80ae63828c1f718a7cafe79f84701f79f45144d11b43f2089f87e4126d7c';
const expectedCandidateMigrationSha = 'b249e1e6f356dc6a1d04f7d3ddfd1fa7a0bf20e5ec8fe472ddac6e45a8ca9df4';
assert(sha256(migration) === expectedCandidateMigrationSha, 'candidate migration bytes drifted');
assert(sha256(legacyImport) === expectedLegacyImportSha, 'legacy 009 migration bytes drifted');

console.log(
  JSON.stringify({
    candidateMigrationSha256: sha256(migration),
    legacyImportSha256: sha256(legacyImport),
    ddlCompatibilityTable: false,
    sharedPrivateFunctions,
    oldAndCandidateImportersUseSharedFunctions: true,
  }),
);
