import { expect, test } from 'bun:test';
import {
  type AuditLedger,
  buildQualificationInventory,
  type InventoryBank,
} from './qualification-audit-inventory';

const bank = (path: string, ids: readonly string[]): InventoryBank => ({
  path,
  questions: ids.map((id, index) => ({ id, revision: index + 1 })),
});

const ledger = (
  course: string,
  path: string,
  entries: AuditLedger['entries'],
  locale: 'ja' | 'en' = 'ja',
): AuditLedger => ({
  course,
  bank: 'mock-2026-11',
  assets: { [locale]: { path: `public/${path}`, sha256: 'fixture' } },
  entries,
});

test('keeps original 42/5158 scope and unreferenced DOP/DEA/SOA banks', () => {
  const originalPaths = [
    'courses/dop-c02/mock-2026-11.json',
    'courses/dea-c01/mock-2026-11.json',
    'courses/soa-c03/mock-2026-11.json',
    ...Array.from({ length: 39 }, (_, index) => `courses/original-${index}/questions.json`),
  ];
  const result = buildQualificationInventory({
    rawBanks: [
      bank('courses/dop-c02/mock-2026-11.json', ['dop-1']),
      bank('courses/dea-c01/mock-2026-11.json', ['dea-1']),
      bank('courses/soa-c03/mock-2026-11.json', ['soa-1']),
      bank('courses/dva-c02/mock-2026-11.json', ['dva-1']),
      bank('courses/dva-c03/mock-2026-11.json', ['dva-1']),
      ...originalPaths.slice(3).map((path) => bank(path, [`original-${path}`])),
    ],
    catalogActivePaths: ['courses/dva-c03/mock-2026-11.json'],
    catalogArchivePaths: ['courses/dva-c02/mock-2026-11.json'],
    originalScope: {
      files: 42,
      records: 5158,
      paths: originalPaths,
    },
  });
  expect(result.rawFiles).toBe(44);
  expect(result.unreferencedPaths).toContain('courses/dop-c02/mock-2026-11.json');
  expect(result.unreferencedPaths).toContain('courses/dea-c01/mock-2026-11.json');
  expect(result.unreferencedPaths).toContain('courses/soa-c03/mock-2026-11.json');
  expect(result.catalogActive).toBe(1);
  expect(result.catalogArchive).toBe(1);
  expect(result.catalogUnion).toBe(1);
  const duplicatePaths = [
    'courses/original-0/questions.json',
    ...Array.from({ length: 41 }, (_, index) => `courses/original-${index}/questions.json`),
  ];
  expect(() =>
    buildQualificationInventory({
      rawBanks: [...new Set(duplicatePaths)].map((path) => bank(path, [path])),
      catalogActivePaths: [],
      catalogArchivePaths: [],
      originalScope: { files: 42, records: 5158, paths: duplicatePaths },
    }),
  ).toThrow('duplicate paths');
});

test('keeps same ID at different revisions and reports cross-bank duplicate keys', () => {
  const result = buildQualificationInventory({
    rawBanks: [bank('courses/a/mock.json', ['q']), bank('courses/b/mock.json', ['q'])],
    catalogActivePaths: ['courses/a/mock.json'],
    catalogArchivePaths: ['courses/b/mock.json'],
  });
  expect(result.duplicateQuestionKeys).toEqual(['q@1']);
});

const assertThrows = (input: Parameters<typeof buildQualificationInventory>[0], message?: string) =>
  expect(() => buildQualificationInventory(input)).toThrow(message);

test('fails closed for missing, ambiguous, malformed, and mismatched ledger data', () => {
  const rawBanks = [
    bank('courses/dva-c02/mock-2026-11.json', ['q', 'q']),
    bank('courses/dva-c03/mock-2026-11.json', ['q']),
  ];
  const base = { rawBanks, catalogActivePaths: [], catalogArchivePaths: [] };
  const check = (course: string, entries: AuditLedger['entries'], message?: string) =>
    assertThrows(
      { ...base, ledgers: [ledger(course, 'courses/dva-c02/mock-2026-11.json', entries)] },
      message,
    );
  check('dva-c02', [{ id: 'missing', status: 'reviewed' }], 'missing');
  check('dva-c02', [{ id: 'q', status: 'reviewed' }]);
  check('dva-c03', [{ id: 'q', revision: 1, status: 'reviewed' }], 'mismatch');
  check('dva-c02', [{ id: 'q', revision: 0, status: 'reviewed' }]);
  assertThrows(
    {
      ...base,
      ledgers: [{ ...ledger('dva-c02', 'courses/dva-c02/mock-2026-11.json', []), assets: undefined }],
    },
    'asset',
  );
  check(
    'dva-c02',
    [
      { id: 'q', revision: 1, status: 'pending' },
      { id: 'q', revision: 1, status: 'pending' },
    ],
    'duplicate ledger entry',
  );
});
test('computes reviewed and pending without treating semantic metadata as reviewed', () => {
  const result = buildQualificationInventory({
    rawBanks: [bank('courses/clf-c02/mock-2026-11.json', ['q1', 'q2'])],
    catalogActivePaths: ['courses/clf-c02/mock-2026-11.json'],
    catalogArchivePaths: [],
    ledgers: [
      ledger('clf-c02', 'courses/clf-c02/mock-2026-11.json', [
        { id: 'q1', revision: 1, status: 'reviewed' },
        { id: 'q2', revision: 2, status: 'partial' },
      ]),
    ],
  });
  expect(result.ledgers).toEqual([
    { course: 'clf-c02', bank: 'mock-2026-11', expected: 2, reviewed: 1, pending: 1 },
  ]);
  const path = 'courses/mla-c02/mock-2026-11.json';
  const english = buildQualificationInventory({
    rawBanks: [bank(path, ['mla-1'])],
    catalogActivePaths: [path],
    catalogArchivePaths: [],
    ledgers: [ledger('mla-c02', path, [{ id: 'mla-1', revision: 1, status: 'reviewed' }], 'en')],
  });
  expect(english.ledgers[0]).toMatchObject({ course: 'mla-c02', reviewed: 1, pending: 0 });
  assertThrows(
    {
      rawBanks: [bank(path, ['mla-1'])],
      catalogActivePaths: [path],
      catalogArchivePaths: [],
      ledgers: [ledger('mla-c02', path, [], 'ja')],
    },
    'no en asset',
  );
});
