import { createHash } from 'node:crypto';
import type { HistoricalDelivery } from './history-resume-prototype';
import { LOCALES } from './history-resume-prototype';

export type Manifest = {
  assets: { unit: { id: string }; contentVersion: string; contentHash: string }[];
};

export type LegacyFullAsset = {
  contentHash: string;
  contentVersion: string;
  finalPolicy: HistoricalDelivery['finalPolicy'];
  timing: HistoricalDelivery['timing'];
  totalSteps: number;
  unit: HistoricalDelivery['unit'];
  checkpoints: HistoricalDelivery['checkpoints'];
  finalQuestions: HistoricalDelivery['finalQuestions'];
  locale: (typeof LOCALES)[number];
  steps: HistoricalDelivery['steps'];
  unitId: string;
};

export type FullIndex = {
  schemaVersion: 1;
  assets: {
    contentHash: string;
    bodyHash: string;
    contentVersion: string;
    locale: string;
    path: string;
    unitId: string;
  }[];
};

export const serialized = (value: unknown) => `${JSON.stringify(value, null, 2)}\n`;
export const bodyHash = (value: unknown) =>
  createHash('sha256')
    .update(Buffer.from(serialized(value), 'utf8'))
    .digest('hex');
export const bytesHash = (value: Uint8Array) => createHash('sha256').update(value).digest('hex');
export const assetKey = (unitId: string, contentVersion: string) => `${unitId}\0${contentVersion}`;

export function authorizedKeys(legacy: Manifest, compatibility: Manifest) {
  return new Set(
    [...legacy.assets, ...compatibility.assets].map(({ unit, contentVersion }) =>
      assetKey(unit.id, contentVersion),
    ),
  );
}

export async function validateCompatibilityIndex(
  legacy: Manifest,
  compatibility: Manifest,
  index: FullIndex,
  readAsset: (path: string) => Promise<Uint8Array>,
) {
  const authorized = authorizedKeys(legacy, compatibility);
  const compatibilityByKey = new Map(
    compatibility.assets.map((asset) => [assetKey(asset.unit.id, asset.contentVersion), asset]),
  );
  const rowsByKey = new Map<string, FullIndex['assets']>();
  for (const reference of index.assets) {
    const key = assetKey(reference.unitId, reference.contentVersion);
    if (!authorized.has(key)) throw new Error(`Historical full asset is not authorized: ${key}`);
    const rows = rowsByKey.get(key) ?? [];
    rows.push(reference);
    rowsByKey.set(key, rows);
  }
  for (const reference of legacy.assets) {
    const key = assetKey(reference.unit.id, reference.contentVersion);
    if ((rowsByKey.get(key) ?? []).length !== LOCALES.length)
      throw new Error(`Historical legacy assets are incomplete: ${key}`);
  }
  for (const [key, reference] of compatibilityByKey) {
    const rows = rowsByKey.get(key) ?? [];
    if (rows.length !== LOCALES.length)
      throw new Error(`Historical compatibility assets are incomplete: ${key}`);
    const locales = new Set(rows.map(({ locale }) => locale));
    if (locales.size !== LOCALES.length || LOCALES.some((locale) => !locales.has(locale)))
      throw new Error(`Historical compatibility locales are incomplete or duplicated: ${key}`);
    for (const row of rows) {
      if (row.contentHash !== reference.contentHash)
        throw new Error(`Historical compatibility content hash mismatch: ${row.path}`);
      if (!row.path.endsWith(`.${row.locale}.json`))
        throw new Error(`Historical compatibility path mismatch: ${row.path}`);
      const bytes = await readAsset(row.path);
      if (bytesHash(bytes) !== row.bodyHash)
        throw new Error(`Historical compatibility body hash mismatch: ${row.path}`);
      const value = JSON.parse(new TextDecoder().decode(bytes)) as Partial<LegacyFullAsset>;
      if (
        value.unit?.id !== row.unitId ||
        value.contentVersion !== row.contentVersion ||
        value.contentHash !== row.contentHash
      )
        throw new Error(`Historical compatibility identity mismatch: ${row.path}`);
    }
  }
}
