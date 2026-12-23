import { expect, test } from 'bun:test';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { auditLocales, checkAuditEvidence } from './audit-evidence';
import { createAuditEvidenceFixture } from './audit-evidence-test-fixture';
import { buildQualificationInventory } from './qualification-audit-inventory';

test('historical evidence verifies old digests without borrowing approval for the current bank', () => {
  const { root, content, assets } = createAuditEvidenceFixture({
    prefix: 'kaq-audit-history-',
    content: JSON.stringify([{ id: 'one', revision: 1, correct: ['D'] }]),
    reviewedId: 'one',
    revision: 1,
    answer: 'D',
  });
  const historicalAssets = 'docs/reviews/test-audit/assets-snapshot';
  const ledger = { course: 'example', bank: 'mock', historicalAssets, assets, entries: [] };
  try {
    mkdirSync(join(root, historicalAssets), { recursive: true });
    for (const locale of auditLocales) {
      writeFileSync(join(root, historicalAssets, `${locale}.json.gz`), gzipSync(content));
    }
    writeFileSync(join(root, assets.ja.path), content.replace('"revision":1', '"revision":2'));
    expect(checkAuditEvidence(root, ledger).snapshotQuestions).toEqual([
      { id: 'one', revision: 1, correct: 'D' },
    ]);
    expect(() => checkAuditEvidence(root, { ...ledger, historicalAssets: '../elsewhere' })).toThrow(
      'Invalid historical audit snapshot directory',
    );
    expect(() => checkAuditEvidence(root, { ...ledger, historicalAssets: undefined })).toThrow(
      'ja: asset changed',
    );
    writeFileSync(
      join(root, historicalAssets, 'en.json.gz'),
      gzipSync(content.replace('"revision":1', '"revision":2')),
    );
    expect(() => checkAuditEvidence(root, ledger)).toThrow('en: asset changed');
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('reports a verified historical audit against its own revision rather than the current version', () => {
  const path = 'courses/saa-c03/mock-questions.json';
  const current = { id: 'one', revision: 2 };
  const historical = {
    course: 'saa-c03',
    bank: 'mock-questions',
    assets: { ja: { path: `public/${path}`, sha256: 'fixture' } },
    entries: [{ id: 'one', revision: 1, status: 'reviewed' }],
    validatedSnapshot: [{ id: 'one', revision: 1 }],
  };
  const result = buildQualificationInventory({
    rawBanks: [{ path, questions: [current] }],
    catalogActivePaths: [path],
    catalogArchivePaths: [],
    ledgers: [historical],
  });
  expect(result.ledgers[0]).toMatchObject({ historical: true, reviewed: 1, pending: 0 });
  expect(() =>
    buildQualificationInventory({
      rawBanks: [{ path, questions: [current] }],
      catalogActivePaths: [path],
      catalogArchivePaths: [],
      ledgers: [{ ...historical, validatedSnapshot: undefined }],
    }),
  ).toThrow('ledger entry is ambiguous or missing');
});
