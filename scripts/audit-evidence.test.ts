import { expect, test } from 'bun:test';
import { createHash } from 'node:crypto';
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { auditLocales, checkAuditEvidence } from './audit-evidence';
import { createAuditEvidenceFixture } from './audit-evidence-test-fixture';

test('only explicit per-question, per-locale evidence counts as reviewed', () => {
  const fixture = createAuditEvidenceFixture({
    prefix: 'kaq-audit-',
    content: JSON.stringify([
      { id: 'one', revision: 1, correct: ['D'] },
      { id: 'two', revision: 2, correct: ['D'] },
    ]),
    reviewedId: 'one',
    revision: 1,
    answer: 'D',
  });
  const { root, content, sha256, assets, evidencePath } = fixture;
  try {
    const evidence = readFileSync(evidencePath, 'utf8');
    const reviewedEntry = {
      id: 'one',
      status: 'reviewed' as const,
      evidence: 'evidence.md',
    } as { id: string; status: 'reviewed'; evidence: string; evidenceSha256?: string };
    Object.defineProperty(reviewedEntry, 'evidenceSha256', {
      enumerable: true,
      get: () => createHash('sha256').update(readFileSync(evidencePath, 'utf8')).digest('hex'),
    });
    const ledger = {
      course: 'example',
      bank: 'mock',
      assets,
      entries: [reviewedEntry],
    };
    expect(checkAuditEvidence(root, ledger)).toEqual({ total: 2, reviewed: 1, pending: 1 });
    expect(checkAuditEvidence(root, { ...ledger, entries: [{ id: 'one', status: 'partial' }] })).toEqual(
      { total: 2, reviewed: 0, pending: 2 },
    );
    expect(() =>
      checkAuditEvidence(root, {
        ...ledger,
        assets: { ...assets, en: assets.de, de: assets.en },
      }),
    ).toThrow('asset path does not match');
    const wrongAnswer = content.replace('"correct":["D"]', '"correct":["A"]');
    writeFileSync(join(root, assets.en.path), wrongAnswer);
    const wrongHash = createHash('sha256').update(wrongAnswer).digest('hex');
    expect(() =>
      checkAuditEvidence(root, {
        ...ledger,
        assets: { ...assets, en: { ...assets.en, sha256: wrongHash } },
      }),
    ).toThrow('answers do not match source');
    writeFileSync(join(root, assets.en.path), content);
    const multiContent = content.replaceAll('"correct":["D"]', '"correct":["B","E"]');
    const multiHash = createHash('sha256').update(multiContent).digest('hex');
    const multiAssets = Object.fromEntries(
      auditLocales.map((locale) => {
        const asset = assets[locale];
        writeFileSync(join(root, asset.path), multiContent);
        return [locale, { ...asset, sha256: multiHash }];
      }),
    );
    writeFileSync(
      join(root, 'evidence.md'),
      evidence.replaceAll(sha256, multiHash).replaceAll('|D|確認済み|PASS|', '|E,B|確認済み|PASS|'),
    );
    expect(checkAuditEvidence(root, { ...ledger, assets: multiAssets }).reviewed).toBe(1);
    for (const locale of auditLocales) writeFileSync(join(root, assets[locale].path), content);
    writeFileSync(join(root, 'evidence.md'), evidence);
    expect(() =>
      checkAuditEvidence(root, { ...ledger, entries: [...ledger.entries, ledger.entries[0]] }),
    ).toThrow('duplicate ID');
    expect(() =>
      checkAuditEvidence(root, {
        ...ledger,
        entries: [
          ...ledger.entries,
          {
            id: 'two',
            status: 'reviewed',
            evidence: 'evidence.md',
            evidenceSha256: reviewedEntry.evidenceSha256,
          },
        ],
      }),
    ).toThrow('two: missing or duplicate evidence section');
    writeFileSync(
      join(root, 'evidence.md'),
      evidence.replace('|zh-TW|確認済み|確認済み|確認済み|D|確認済み|PASS|', ''),
    );
    expect(() => checkAuditEvidence(root, ledger)).toThrow('missing reviewed locale zh-TW');
    writeFileSync(join(root, 'evidence.md'), evidence.replace('|ja|確認済み|', '|ja|未検証|'));
    expect(() => checkAuditEvidence(root, ledger)).toThrow('missing reviewed locale ja');
    writeFileSync(
      join(root, 'evidence.md'),
      evidence.replace('|ja|確認済み|確認済み|確認済み|D|', '|ja|確認済み|確認済み|確認済み|A|'),
    );
    expect(() => checkAuditEvidence(root, ledger)).toThrow('missing reviewed locale ja');
    writeFileSync(
      join(root, 'evidence.md'),
      evidence.replace(
        '- AWS根拠: https://docs.aws.amazon.com/example — supported statement',
        'no source',
      ),
    );
    expect(() => checkAuditEvidence(root, ledger)).toThrow('missing AWS source');
    writeFileSync(join(root, 'evidence.md'), evidence.replace('revision: 1', 'revision: 2'));
    expect(() => checkAuditEvidence(root, ledger)).toThrow('evidence revision does not match source');
    writeFileSync(join(root, 'evidence.md'), evidence.replace(`- en SHA-256: ${sha256}`, ''));
    expect(() => checkAuditEvidence(root, ledger)).toThrow('evidence is not bound to en asset');
    writeFileSync(join(root, assets.ja.path), '[]');
    expect(() => checkAuditEvidence(root, ledger)).toThrow('ja: asset changed');
    const emptyHash = createHash('sha256').update('[]').digest('hex');
    const emptyAssets = Object.fromEntries(
      auditLocales.map((locale) => {
        const asset = assets[locale];
        writeFileSync(join(root, asset.path), '[]');
        return [locale, { ...asset, sha256: emptyHash }];
      }),
    );
    expect(() => checkAuditEvidence(root, { ...ledger, assets: emptyAssets, entries: [] })).toThrow(
      'Source question bank is empty',
    );
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('the checked-in SCS ledger is consistent with its evidence and current assets', () => {
  const ledger = JSON.parse(readFileSync('docs/reviews/20261215-scs-c03-audit-ledger.json', 'utf8'));
  expect(checkAuditEvidence(process.cwd(), ledger).total).toBeGreaterThan(0);
});
