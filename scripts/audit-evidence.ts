import { createHash } from 'node:crypto';
import { readFileSync, realpathSync } from 'node:fs';
import { isAbsolute, relative, resolve } from 'node:path';
import { locales } from '../src/locales';
import { sourceLocaleOf } from '../src/questionSourceLocale';
import { hasRequiredAuditSources } from './audit-evidence-source-policy';
import { assertNoHeldReviewedQuestions, loadAuditHolds } from './scs-audit-holds';

export const auditLocales = locales;
type Asset = { path: string; sha256: string };
type Entry = {
  id: string;
  status: 'reviewed' | 'pending' | 'partial';
  evidence?: string;
  evidenceSha256?: string;
};
export type Ledger = { course: string; bank: string; assets: Record<string, Asset>; entries: Entry[] };
type Question = { id: string; revision: number; correct: string };
export function readInside(root: string, path: string): string {
  const absolute = realpathSync(resolve(root, path));
  const rel = relative(realpathSync(root), absolute);
  if (isAbsolute(path) || rel.startsWith('..') || isAbsolute(rel))
    throw new Error(`Invalid path: ${path}`);
  return readFileSync(absolute, 'utf8');
}

function idsFromAsset(content: string, locale: string): Question[] {
  const data: unknown = JSON.parse(content);
  if (!Array.isArray(data)) throw new Error(`${locale}: expected an array`);
  const ids = data.map((item: unknown) => {
    if (
      !item ||
      typeof item !== 'object' ||
      !('id' in item) ||
      typeof item.id !== 'string' ||
      !('revision' in item) ||
      typeof item.revision !== 'number' ||
      !Number.isInteger(item.revision) ||
      !('correct' in item) ||
      !Array.isArray(item.correct) ||
      !item.correct.length ||
      item.correct.some(
        (answer: unknown) => typeof answer !== 'string' || !answer || answer.includes(','),
      ) ||
      new Set(item.correct).size !== item.correct.length
    ) {
      throw new Error(`${locale}: invalid question ID`);
    }
    return { id: item.id, revision: item.revision, correct: [...item.correct].sort().join(',') };
  });
  if (new Set(ids.map((item) => item.id)).size !== ids.length)
    throw new Error(`${locale}: duplicate question ID`);
  return ids;
}
export function checkAuditEvidence(root: string, ledger: Ledger) {
  const idsByLocale = new Map<string, Question[]>();
  if (!/^[a-z0-9-]+$/.test(ledger.course) || !/^[a-z0-9-]+$/.test(ledger.bank)) {
    throw new Error('Invalid course or bank');
  }
  const sourceLocale = sourceLocaleOf(`courses/${ledger.course}/${ledger.bank}.json`);
  if (Object.keys(ledger.assets).length !== auditLocales.length)
    throw new Error('Expected ten locale assets');
  const paths = new Set<string>();
  for (const locale of auditLocales) {
    const asset = ledger.assets[locale];
    if (!asset || !/^[a-f0-9]{64}$/.test(asset.sha256))
      throw new Error(`${locale}: missing asset or SHA-256`);
    if (paths.has(asset.path)) throw new Error(`${locale}: duplicate asset path`);
    const prefix = locale === sourceLocale ? 'public' : `public/translations/${locale}`;
    if (asset.path !== `${prefix}/courses/${ledger.course}/${ledger.bank}.json`) {
      throw new Error(`${locale}: asset path does not match course, bank and locale`);
    }
    paths.add(asset.path);
    const content = readInside(root, asset.path);
    if (createHash('sha256').update(content).digest('hex') !== asset.sha256)
      throw new Error(`${locale}: asset changed`);
    idsByLocale.set(locale, idsFromAsset(content, locale));
  }
  const sourceIds = idsByLocale.get(sourceLocale) as Question[];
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
  return { total: sourceIds.length, reviewed, pending: sourceIds.length - reviewed };
}
