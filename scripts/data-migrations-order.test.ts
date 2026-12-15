import { expect, test } from 'bun:test';
import { readdirSync } from 'node:fs';
import { dataMigrations } from './data-migrations';

function assertMigrationOrder(names: readonly string[]) {
  if (new Set(names).size !== names.length) throw new Error('Duplicate migration filename.');
  if (![...names].every((name) => /^\d{12}_/.test(name)))
    throw new Error('Migration filename is missing its timestamp prefix.');
  const timestamps = names.map((name) => name.slice(0, 12));
  if (new Set(timestamps).size !== timestamps.length) throw new Error('Migration timestamp collision.');
  if (JSON.stringify(names) !== JSON.stringify([...names].sort()))
    throw new Error('Migrations are not timestamp ordered.');
}

test('data migrations remain unique and timestamp ordered', () => {
  assertMigrationOrder(dataMigrations);
  assertMigrationOrder(
    readdirSync('supabase/migrations')
      .filter((name) => name.endsWith('.sql'))
      .sort(),
  );
});

test('rejects different migration names with the same timestamp', () => {
  expect(() =>
    assertMigrationOrder([
      '202612150001_exam_history_read.sql',
      '202612150001_fundamentals_catalog_revision.sql',
    ]),
  ).toThrow('Migration timestamp collision.');
});
