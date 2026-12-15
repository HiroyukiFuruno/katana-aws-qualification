import type { Locale } from '../../locales';
import type { DeliveryUnitAsset } from './artifactTypes';
import { type Fetcher, fetchDeliveryJson } from './loadIndex';

type Index = {
  schemaVersion: 1;
  assets: {
    bodyHash: string;
    contentHash: string;
    contentVersion: string;
    locale: Locale;
    path: string;
    unitId: string;
  }[];
};
let indexCache: Promise<Index> | undefined;

export function parseLegacyFullIndex(value: unknown): Index {
  if (!value || typeof value !== 'object' || (value as { schemaVersion?: unknown }).schemaVersion !== 1)
    throw new Error('Historical full delivery index is invalid.');
  const assets = (value as { assets?: unknown }).assets;
  if (!Array.isArray(assets)) throw new Error('Historical full delivery index is invalid.');
  const identities = new Set<string>();
  return {
    schemaVersion: 1,
    assets: assets.map((item) => {
      if (!item || typeof item !== 'object')
        throw new Error('Historical full delivery index is invalid.');
      const row = item as Record<string, unknown>;
      if (
        typeof row.unitId !== 'string' ||
        typeof row.contentVersion !== 'string' ||
        !/^[a-f0-9]{64}$/.test(row.contentVersion) ||
        typeof row.contentHash !== 'string' ||
        !/^[a-f0-9]{64}$/.test(row.contentHash) ||
        typeof row.bodyHash !== 'string' ||
        !/^[a-f0-9]{64}$/.test(row.bodyHash) ||
        typeof row.locale !== 'string' ||
        typeof row.path !== 'string' ||
        !row.path.endsWith('.json') ||
        row.path.includes('/') ||
        row.path.includes('..')
      )
        throw new Error('Historical full delivery index is invalid.');
      const identity = `${row.unitId}\u0000${row.contentVersion}\u0000${row.locale}`;
      if (identities.has(identity)) throw new Error('Historical full delivery index is invalid.');
      identities.add(identity);
      return row as Index['assets'][number];
    }),
  };
}

async function loadIndex(fetcher: Fetcher = fetch) {
  if (fetcher !== fetch) {
    return parseLegacyFullIndex(
      await fetchDeliveryJson('/fundamentals/delivery/legacy-full-index.json', undefined, fetcher),
    );
  }
  if (!indexCache) {
    indexCache = fetchDeliveryJson('/fundamentals/delivery/legacy-full-index.json')
      .then(parseLegacyFullIndex)
      .catch((cause: unknown) => {
        indexCache = undefined;
        throw cause;
      });
  }
  return indexCache;
}

export async function legacyFullLesson(
  unitId: string,
  contentVersion: string,
  locale: Locale,
  fetcher: Fetcher = fetch,
) {
  const index = await loadIndex(fetcher);
  const reference = index.assets.find(
    (item) => item.unitId === unitId && item.contentVersion === contentVersion && item.locale === locale,
  );
  if (!reference) return undefined;
  const response = await fetcher(`/fundamentals/delivery/legacy-full/${reference.path}`);
  if (!response.ok) throw new Error('Historical full delivery is unavailable.');
  const bytes = new Uint8Array(await response.arrayBuffer());
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  const actualBodyHash = Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, '0'),
  ).join('');
  if (actualBodyHash !== reference.bodyHash) throw new Error('Historical full delivery hash mismatch.');
  const value: unknown = JSON.parse(new TextDecoder().decode(bytes));
  if (!value || typeof value !== 'object') throw new Error('Historical full delivery is invalid.');
  const asset = value as DeliveryUnitAsset & { unitId?: string; locale?: Locale };
  if (
    (asset.unitId !== undefined && asset.unitId !== unitId) ||
    (asset.locale !== undefined && asset.locale !== locale) ||
    !asset.unit ||
    asset.unit.id !== unitId ||
    asset.contentVersion !== contentVersion ||
    asset.contentHash !== reference.contentHash ||
    asset.contentHash.length !== 64 ||
    !Array.isArray(asset.steps) ||
    !Array.isArray(asset.checkpoints) ||
    !Array.isArray(asset.finalQuestions) ||
    asset.steps.length !== asset.totalSteps ||
    asset.finalQuestions.length !== asset.finalPolicy.questionCount
  )
    throw new Error('Historical full delivery identity is invalid.');
  return asset;
}
