import { createHash } from 'node:crypto';
import { readFileSync, realpathSync } from 'node:fs';
import { isAbsolute, relative, resolve } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { locales } from '../src/locales';
import { sourceLocaleOf } from '../src/questionSourceLocale';
import type { Ledger } from './audit-evidence';

type Question = { id: string; revision: number; correct: string };
function safeResolvedPath(root: string, path: string): string {
  const absolute = realpathSync(resolve(root, path));
  const rel = relative(realpathSync(root), absolute);
  if (isAbsolute(path) || rel.startsWith('..') || isAbsolute(rel))
    throw new Error(`Invalid path: ${path}`);
  return absolute;
}

export function readInside(root: string, path: string): string {
  return readFileSync(safeResolvedPath(root, path), 'utf8');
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
export function readAuditAssets(root: string, ledger: Ledger) {
  const idsByLocale = new Map<string, Question[]>();
  const auditLocales = locales;
  const sourceLocale = sourceLocaleOf(`courses/${ledger.course}/${ledger.bank}.json`);
  if (Object.keys(ledger.assets).length !== auditLocales.length)
    throw new Error('Expected ten locale assets');
  const paths = new Set<string>();
  if (
    ledger.historicalAssets !== undefined &&
    !/^docs\/reviews\/[a-z0-9-]+\/assets-snapshot$/.test(ledger.historicalAssets)
  ) {
    throw new Error('Invalid historical audit snapshot directory');
  }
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
    const content =
      ledger.historicalAssets === undefined
        ? readInside(root, asset.path)
        : gunzipSync(
            readFileSync(safeResolvedPath(root, `${ledger.historicalAssets}/${locale}.json.gz`)),
            {
              maxOutputLength: 10 * 1024 * 1024,
            },
          ).toString('utf8');
    if (createHash('sha256').update(content).digest('hex') !== asset.sha256)
      throw new Error(`${locale}: asset changed`);
    idsByLocale.set(locale, idsFromAsset(content, locale));
  }
  return { idsByLocale, sourceIds: idsByLocale.get(sourceLocale) ?? [] };
}
