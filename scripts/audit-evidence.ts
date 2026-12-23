import { createHash } from 'node:crypto';
import { locales } from '../src/locales';
import { readAuditAssets, readInside } from './audit-evidence-assets';
import { hasRequiredAuditSources } from './audit-evidence-source-policy';
import { assertNoHeldReviewedQuestions, loadAuditHolds } from './scs-audit-holds';

export { readInside } from './audit-evidence-assets';
export const auditLocales = locales;
type Asset = { path: string; sha256: string };
type Entry = {
  id: string;
  status: 'reviewed' | 'pending' | 'partial';
  evidence?: string;
  evidenceSha256?: string;
};
export type Ledger = {
  course: string;
  bank: string;
  assets: Record<string, Asset>;
  entries: Entry[];
  historicalAssets?: string;
};
export function checkAuditEvidence(root: string, ledger: Ledger) {
  if (!/^[a-z0-9-]+$/.test(ledger.course) || !/^[a-z0-9-]+$/.test(ledger.bank)) {
    throw new Error('Invalid course or bank');
  }
  const { idsByLocale, sourceIds } = readAuditAssets(root, ledger);
  if (sourceIds.length === 0) throw new Error('Source question bank is empty');
  const expected = new Map(sourceIds.map((item) => [item.id, item]));
  assertNoHeldReviewedQuestions(ledger, expected, loadAuditHolds(root, ledger, readInside));
  for (const locale of auditLocales) {
    const ids = idsByLocale.get(locale) as Question[];
    if (
      ids.length !== sourceIds.length ||
      ids.some(
        (item) =>
          expected.get(item.id)?.revision !== item.revision ||
          expected.get(item.id)?.correct !== item.correct,
      )
    ) {
      throw new Error(`${locale}: question IDs, revisions or answers do not match source`);
    }
  }
  const seen = new Set<string>();
  let reviewed = 0;
  for (const entry of ledger.entries) {
    if (!expected.has(entry.id) || seen.has(entry.id))
      throw new Error(`Unknown or duplicate ID: ${entry.id}`);
    seen.add(entry.id);
    if (entry.status === 'pending' || entry.status === 'partial') continue;
    if (entry.status !== 'reviewed' || !entry.evidence)
      throw new Error(`${entry.id}: invalid status or evidence`);
    const text = readInside(root, entry.evidence);
    if (!entry.evidenceSha256 || !/^[a-f0-9]{64}$/.test(entry.evidenceSha256))
      throw new Error(`${entry.id}: missing evidence SHA-256`);
    if (createHash('sha256').update(text).digest('hex') !== entry.evidenceSha256)
      throw new Error(`${entry.id}: evidence changed`);
    for (const locale of auditLocales) {
      if (!text.split('\n').includes(`- ${locale} SHA-256: ${ledger.assets[locale].sha256}`)) {
        throw new Error(`${entry.id}: evidence is not bound to ${locale} asset`);
      }
    }
    const sections = text.split(/^## /m).filter((part) => part.split('\n', 1)[0].trim() === entry.id);
    if (sections.length !== 1) throw new Error(`${entry.id}: missing or duplicate evidence section`);
    const section = sections[0];
    if (
      !new RegExp(`^[-*] revision: ${expected.get(entry.id)?.revision}(?:\\s|\\/|$)`, 'm').test(section)
    ) {
      throw new Error(`${entry.id}: evidence revision does not match source`);
    }
    for (const locale of auditLocales) {
      const rows = section.split('\n').filter((line) => line.startsWith(`|${locale}|`));
      const cells =
        rows[0]
          ?.split('|')
          .slice(1, -1)
          .map((cell) => cell.trim()) ?? [];
      if (
        rows.length !== 1 ||
        cells.length !== 7 ||
        cells[6] !== 'PASS' ||
        [1, 2, 3, 5].some((index) => cells[index] !== '確認済み') ||
        cells[4]
          .split(',')
          .map((answer) => answer.trim())
          .sort()
          .join(',') !== expected.get(entry.id)?.correct
      ) {
        throw new Error(`${entry.id}: missing reviewed locale ${locale}`);
      }
    }
    if (!hasRequiredAuditSources(entry.id, expected.get(entry.id)?.revision ?? -1, section)) {
      throw new Error(`${entry.id}: missing AWS source`);
    }
    reviewed += 1;
  }
  return {
    total: sourceIds.length,
    reviewed,
    pending: sourceIds.length - reviewed,
    ...(ledger.historicalAssets === undefined ? {} : { snapshotQuestions: sourceIds }),
  };
}
