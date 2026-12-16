import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { checkAuditEvidence, type Ledger } from './audit-evidence';

const ledgers = [
  {
    path: 'docs/reviews/20261216-clf-c02-next10-independent-ledger.json',
    course: 'clf-c02',
    bank: 'mock-2026-11',
  },
  {
    path: 'docs/reviews/20261216-dva-c02-first10/ledger.json',
    course: 'dva-c02',
    bank: 'mock-2026-11',
  },
  {
    path: 'docs/reviews/20261216-saa-c03-mock-performance-05-014/ledger.json',
    course: 'saa-c03',
    bank: 'mock-questions',
  },
  {
    path: 'docs/reviews/20261216-aif-c01-first10-gate/ledger.json',
    course: 'aif-c01',
    bank: 'mock-2026-11',
  },
  {
    path: 'docs/reviews/20261216-dea-c01-first10-gate/ledger.json',
    course: 'dea-c01',
    bank: 'mock-2026-11',
  },
  {
    path: 'docs/reviews/20261216-dop-c02-first10-gate/ledger.json',
    course: 'dop-c02',
    bank: 'mock-2026-11',
  },
  {
    path: 'docs/reviews/20261216-ans-c01-first10-gate/ledger.json',
    course: 'ans-c01',
    bank: 'mock-2026-11',
  },
] as const;

test('new audit ledgers remain valid without freezing their totals', () => {
  for (const expected of ledgers) {
    const ledger = JSON.parse(readFileSync(expected.path, 'utf8')) as Ledger;
    expect(ledger.course).toBe(expected.course);
    expect(ledger.bank).toBe(expected.bank);
    expect(ledger.entries.filter((entry) => entry.status === 'reviewed').length).toBeGreaterThanOrEqual(
      10,
    );

    const result = checkAuditEvidence(process.cwd(), ledger);
    expect(result.reviewed).toBeGreaterThanOrEqual(10);
  }
});
