import { expect, test } from 'bun:test';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { auditLocales, checkAuditEvidence } from './audit-evidence';

test('English source banks bind the source and translation paths to their declared locales', () => {
  const root = mkdtempSync(join(tmpdir(), 'kaq-audit-english-'));
  try {
    const content = JSON.stringify([{ id: 'one', revision: 1, correct: ['A'] }]);
    const sha256 = createHash('sha256').update(content).digest('hex');
    const assets = Object.fromEntries(
      auditLocales.map((locale) => {
        const prefix = locale === 'en' ? 'public' : `public/translations/${locale}`;
        const path = `${prefix}/courses/mla-c02/mock-2026-11.json`;
        mkdirSync(dirname(join(root, path)), { recursive: true });
        writeFileSync(join(root, path), content);
        return [locale, { path, sha256 }];
      }),
    );
    const ledger = { course: 'mla-c02', bank: 'mock-2026-11', assets, entries: [] };
    expect(checkAuditEvidence(root, ledger)).toEqual({ total: 1, reviewed: 0, pending: 1 });
    expect(() =>
      checkAuditEvidence(root, { ...ledger, assets: { ...assets, en: assets.ja, ja: assets.en } }),
    ).toThrow('asset path does not match');
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
