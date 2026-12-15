import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { contentPayloadHash } from './content-translation-provenance';
import { narrativeHash } from './fundamentals-translation-data';

export const LIMITED_LOCALES = ['de', 'en', 'es', 'fr', 'it', 'ko', 'pt', 'zh-CN', 'zh-TW'] as const;
export const LIMITED_PATHS = [
  'fundamentals/content.json',
  'fundamentals/delivery/networking-basics.json',
  'fundamentals/delivery/index.json',
] as const;
type Json = Record<string, unknown>;
type Evidence = {
  locale: string;
  path: string;
  sourceHash: string;
  payloadHash: string;
  assetSha256: string;
  unitHash: string;
  review: { status: 'pass'; model: string; thread: string };
  natural: Json;
};
type Options = {
  root: string;
  staging: string;
  evidencePath: string;
  historyRoot?: string;
  locales?: readonly string[];
  paths?: readonly string[];
  requireAllLocales?: boolean;
};

const json = async (path: string) => JSON.parse(await readFile(path, 'utf8')) as Json;
const bytesHash = (value: Uint8Array) => createHash('sha256').update(value).digest('hex');
const pathFor = (root: string, locale: string, path: string) =>
  join(root, 'public', 'translations', locale, path);
const canonicalPath = (root: string, path: string) => join(root, 'public', path);
const key = (locale: string, path: string) => `${locale}\u0000${path}`;

function assertScope(paths: readonly string[], locales: readonly string[]) {
  if (paths.some((path) => !LIMITED_PATHS.includes(path as (typeof LIMITED_PATHS)[number])))
    throw new Error('Unsupported limited materialization path.');
  if (locales.some((locale) => !LIMITED_LOCALES.includes(locale as (typeof LIMITED_LOCALES)[number])))
    throw new Error('Unsupported limited materialization locale.');
  if (new Set(paths).size !== paths.length || new Set(locales).size !== locales.length)
    throw new Error('Duplicate limited materialization scope.');
}

import { assertFreshEvidence } from './limited-fundamentals-materializer-validation';

export async function planLimitedMaterialization(options: Options) {
  const locales = options.locales ?? LIMITED_LOCALES;
  const paths = options.paths ?? LIMITED_PATHS;
  assertScope(paths, locales);
  if (options.requireAllLocales !== false && locales.length !== LIMITED_LOCALES.length)
    throw new Error('All nine locales are required for publication materialization.');
  const evidence = (await json(options.evidencePath)).entries as Evidence[];
  if (!Array.isArray(evidence)) throw new Error('Evidence entries are missing.');
  if (options.historyRoot) {
    const history = await json(join(options.historyRoot, 'manifest.json'));
    const hashes = Array.isArray(history.hashes) ? history.hashes : [];
    for (const hash of hashes) {
      const narrative = await json(join(options.historyRoot, 'cache', `narrative-${hash}.json`));
      if (!narrative.model || !narrative.thread)
        throw new Error(`Missing generated narrative provenance for ${hash}.`);
      if (hash === '7710fc897bc66e7e103d7952d33f698072f5a2339e08a29602ac4a91337e5d2e') {
        const review = await json(join(options.historyRoot, 'cache', `review-${hash}.json`));
        if (!review.model || !review.thread || review.review?.status !== 'pass')
          throw new Error(`Missing generated question review for ${hash}.`);
      }
    }
  }
  const expected = new Set(locales.flatMap((locale) => paths.map((path) => key(locale, path))));
  const actual = new Set(evidence.map((entry) => key(entry.locale, entry.path)));
  if (expected.size !== actual.size || [...expected].some((item) => !actual.has(item)))
    throw new Error('Evidence scope does not exactly match requested locales and paths.');
  const naturalByLocale = new Map<string, Json>();
  const payloadByLocale = new Map<string, Json>();
  for (const locale of locales) {
    naturalByLocale.set(
      locale,
      await json(join(options.root, 'public', 'translations', locale, 'natural-manifest.json')),
    );
    payloadByLocale.set(
      locale,
      await json(join(options.root, 'public', 'translations', locale, 'payload-manifest.json')),
    );
  }
  for (const path of paths) {
    const source = await json(canonicalPath(options.root, path));
    const sourceHash = narrativeHash(source);
    for (const locale of locales) {
      const targetPath = pathFor(options.root, locale, path);
      const bytes = await readFile(targetPath);
      const translated = JSON.parse(bytes.toString()) as Json;
      const entry = evidence.find((item) => key(item.locale, item.path) === key(locale, path));
      if (!entry) throw new Error(`Missing evidence for ${locale}/${path}.`);
      if (entry.sourceHash !== sourceHash || entry.payloadHash !== contentPayloadHash(translated))
        throw new Error(`${locale}/${path}: evidence hash mismatch.`);
      if (
        entry.natural.sourceHash !== entry.sourceHash ||
        entry.natural.payloadHash !== entry.payloadHash
      )
        throw new Error(`${locale}/${path}: natural manifest hash mismatch.`);
      if (entry.assetSha256 !== bytesHash(bytes))
        throw new Error(`${locale}/${path}: asset SHA mismatch.`);
      const natural = naturalByLocale.get(locale);
      if (!natural) throw new Error(`Missing natural manifest for ${locale}.`);
      const existing = natural[path] as Json | undefined;
      if (!existing) throw new Error(`${locale}/${path}: existing natural manifest is missing.`);
      assertFreshEvidence(entry, existing);
      natural[path] = entry.natural;
      const payload = payloadByLocale.get(locale);
      if (!payload) throw new Error(`Missing payload manifest for ${locale}.`);
      payload[path] = entry.payloadHash;
    }
  }
  const outputs = new Map<string, string>();
  for (const locale of locales) {
    const natural = naturalByLocale.get(locale);
    const payload = payloadByLocale.get(locale);
    if (!natural || !payload) throw new Error(`Missing manifest for ${locale}.`);
    outputs.set(`${locale}/natural-manifest.json`, `${JSON.stringify(natural, null, 2)}\n`);
    outputs.set(`${locale}/payload-manifest.json`, `${JSON.stringify(payload, null, 2)}\n`);
  }
  return outputs;
}
