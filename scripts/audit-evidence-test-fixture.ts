import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { auditLocales } from './audit-evidence';

export type AuditEvidenceFixture = {
  root: string;
  content: string;
  sha256: string;
  assets: Record<string, { path: string; sha256: string }>;
  evidencePath: string;
  sourceUrl: string;
};

type FixtureOptions = {
  prefix: string;
  content: string;
  reviewedId: string;
  revision: number;
  answer: string;
  sourceUrl?: string;
};

export function createAuditEvidenceFixture(options: FixtureOptions): AuditEvidenceFixture {
  const root = mkdtempSync(join(tmpdir(), options.prefix));
  const sha256 = createHash('sha256').update(options.content).digest('hex');
  const assets = Object.fromEntries(
    auditLocales.map((locale) => {
      const prefix = locale === 'ja' ? 'public' : `public/translations/${locale}`;
      const path = `${prefix}/courses/example/mock.json`;
      mkdirSync(dirname(join(root, path)), { recursive: true });
      writeFileSync(join(root, path), options.content);
      return [locale, { path, sha256 }];
    }),
  );
  const fingerprints = auditLocales.map((locale) => `- ${locale} SHA-256: ${sha256}`).join('\n');
  const rows = auditLocales
    .map((locale) => `|${locale}|確認済み|確認済み|確認済み|${options.answer}|確認済み|PASS|`)
    .join('\n');
  const sourceUrl = options.sourceUrl ?? 'https://docs.aws.amazon.com/example';
  const evidencePath = join(root, 'evidence.md');
  writeFileSync(
    evidencePath,
    `${fingerprints}\n## ${options.reviewedId}\n- revision: ${options.revision}\n- AWS根拠: ${sourceUrl} — supported statement\n${rows}\n`,
  );
  return { root, content: options.content, sha256, assets, evidencePath, sourceUrl };
}

export function writeAuditEvidenceLedger(
  fixture: AuditEvidenceFixture,
  entries: Array<{ id: string; status: 'reviewed' | 'pending' | 'partial'; evidence?: string }>,
): string {
  const ledgerPath = join(fixture.root, 'ledger.json');
  writeFileSync(
    ledgerPath,
    JSON.stringify({ course: 'example', bank: 'mock', assets: fixture.assets, entries }),
  );
  return ledgerPath;
}
