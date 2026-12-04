import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import type { HistoricalDelivery } from './history-resume-prototype';
import { validateTranslation } from './history-resume-validation';

const LOCALES = ['ja', 'de', 'en', 'es', 'fr', 'it', 'ko', 'pt', 'zh-CN', 'zh-TW'] as const;
const staticIndex = JSON.parse(
  readFileSync(
    new URL('../public/fundamentals/delivery/legacy-full-index.json', import.meta.url),
    'utf8',
  ),
) as {
  schemaVersion: number;
  assets: {
    bodyHash: string;
    contentHash: string;
    contentVersion: string;
    locale: string;
    path: string;
    unitId: string;
  }[];
};

export function loadStaticHistoricalDelivery(
  unitId: string,
  contentVersion: string,
  locale: (typeof LOCALES)[number],
): HistoricalDelivery {
  if (staticIndex.schemaVersion !== 1) throw new Error('Historical static index is unavailable.');
  const matches = staticIndex.assets.filter(
    (asset) =>
      asset.unitId === unitId && asset.contentVersion === contentVersion && asset.locale === locale,
  );
  if (matches.length !== 1) throw new Error('Historical static asset is unavailable.');
  const reference = matches[0];
  if (!reference || reference.path.includes('/') || reference.path.includes('..'))
    throw new Error('Historical static asset is invalid.');
  const bytes = readFileSync(
    new URL(`../public/fundamentals/delivery/legacy-full/${reference.path}`, import.meta.url),
  );
  if (createHash('sha256').update(bytes).digest('hex') !== reference.bodyHash)
    throw new Error('Historical static asset hash mismatch.');
  const delivery = JSON.parse(bytes.toString('utf8')) as HistoricalDelivery;
  if (
    delivery.unit.id !== unitId ||
    delivery.contentVersion !== contentVersion ||
    delivery.contentHash !== reference.contentHash ||
    delivery.steps.length !== delivery.totalSteps
  )
    throw new Error('Historical static asset identity is unavailable.');
  delivery.catalogHash = delivery.contentHash;
  validateTranslation(
    locale === 'ja' ? delivery : loadStaticHistoricalDelivery(unitId, contentVersion, 'ja'),
    delivery,
  );
  return delivery;
}
