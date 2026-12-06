import { expect, test } from 'bun:test';
import {
  contract,
  contractMatches,
  contractSql,
  type Contract,
} from './owner-shadow-production-contract';

function inventory(expected: Contract) {
  return {
    ownerTables: expected.ownerTables.map((name) => ({ name })),
    privateTables: expected.privateTables.map((name) => ({ name })),
    functions: expected.functions.map((signature) => ({ signature })),
    policies: expected.policies,
  };
}

test('pins all owner, policy, private-table, and public-function inventory names', () => {
  const expected = contract();
  const firstPolicy = expected.policies[0];
  if (!firstPolicy) throw new Error('Expected policy inventory is empty');
  expect(expected.ownerTables).toHaveLength(12);
  expect(expected.policies).toHaveLength(10);
  expect(expected.privateTables).toHaveLength(10);
  expect(expected.functions).toHaveLength(51);
  const complete = inventory(expected);
  expect(contractMatches(complete, expected)).toBe(true);
  expect(
    contractMatches({ ...complete, policies: [{ table: firstPolicy.table, name: 'wrong' }] }, expected),
  ).toBe(false);
  expect(
    contractMatches(
      {
        ...complete,
        ownerTables: complete.ownerTables.slice(1),
      },
      expected,
    ),
  ).toBe(false);
  expect(
    contractMatches(
      {
        ...complete,
        policies: expected.policies.slice(1),
      },
      expected,
    ),
  ).toBe(false);
  expect(
    contractMatches(
      {
        ...complete,
        policies: [...expected.policies, { table: firstPolicy.table, name: 'extra_policy' }],
      },
      expected,
    ),
  ).toBe(false);
  expect(
    contractMatches(
      {
        ...complete,
        functions: complete.functions.slice(1),
      },
      expected,
    ),
  ).toBe(false);
});

test('resolves source signatures through PostgreSQL and rejects unlisted public functions', () => {
  const expected = contract();
  const sql = contractSql();
  expect(sql).toContain("to_regprocedure('public.'||e.signature)");
  expect(sql).toContain("'signature',coalesce(e.signature,p.oid::regprocedure::text)");
  expect(sql).toContain('join resolved_function e on e.oid=p.oid');
  expect(sql).toContain("'pg_proc'::regclass");
  expect(sql).toContain(
    "from pg_policies p join expected_policy e on e.table_name=p.tablename and e.name=p.policyname where p.schemaname='public'",
  );
  expect(sql).toContain("'constraints'");
  expect(sql).toContain("'bodyHash',encode(extensions.digest(p.prosrc,'sha256'),'hex')");
  expect(sql).toContain("'qual',p.qual");
  expect(sql).toContain("'check',p.with_check");
  expect(
    contractMatches(
      {
        ...inventory(expected),
        functions: [...expected.functions, 'unlisted_public_function()'].map((signature) => ({
          signature,
        })),
        policies: expected.policies,
      },
      expected,
    ),
  ).toBe(false);
});
