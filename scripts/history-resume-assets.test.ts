import { expect, test } from 'bun:test';
import {
  bodyHash,
  type FullIndex,
  type Manifest,
  validateCompatibilityIndex,
} from './history-resume-assets';
import { LOCALES } from './history-resume-prototype';

const legacy: Manifest = { assets: [] };
const compatibility: Manifest = {
  assets: [
    { unit: { id: 'fundamentals.compat' }, contentVersion: 'compat-v1', contentHash: 'compat-hash' },
  ],
};
const asset = (locale: string) => ({
  contentHash: 'compat-hash',
  contentVersion: 'compat-v1',
  locale,
  unit: { id: 'fundamentals.compat', title: 'Compatibility' },
  payload: locale,
});
const bytes = (value: unknown) => new TextEncoder().encode(`${JSON.stringify(value, null, 2)}\n`);
const assetBytes = (locale: string, value = asset(locale)) => bytes(value);
const index = (): FullIndex => ({
  schemaVersion: 1,
  assets: LOCALES.map((locale) => {
    const value = asset(locale);
    return {
      contentHash: 'compat-hash',
      bodyHash: bodyHash(value),
      contentVersion: 'compat-v1',
      locale,
      path: `compat.${locale}.json`,
      unitId: 'fundamentals.compat',
    };
  }),
});

test('compatibility full assets are accepted only with all locales and body hashes', async () => {
  const current = index();
  await expect(
    validateCompatibilityIndex(legacy, compatibility, current, async (path) =>
      assetBytes(path.split('.')[1]!),
    ),
  ).resolves.toBeUndefined();
});

test('rejects unauthorized full assets', async () => {
  const current = index();
  current.assets[0] = { ...current.assets[0]!, unitId: 'fundamentals.unknown' };
  await expect(
    validateCompatibilityIndex(legacy, compatibility, current, async () => assetBytes('ja')),
  ).rejects.toThrow('not authorized');
});

test('rejects incomplete compatibility full assets', async () => {
  const current = index();
  current.assets.pop();
  await expect(
    validateCompatibilityIndex(legacy, compatibility, current, async () => assetBytes('ja')),
  ).rejects.toThrow('incomplete');
});

test('rejects compatibility body hash mismatch', async () => {
  const current = index();
  current.assets[0]!.bodyHash = '0'.repeat(64);
  await expect(
    validateCompatibilityIndex(legacy, compatibility, current, async (path) =>
      assetBytes(path.split('.')[1]!),
    ),
  ).rejects.toThrow('body hash mismatch');
});

test('rejects semantically identical JSON with different bytes', async () => {
  const current = index();
  const raw = new TextEncoder().encode(`${JSON.stringify(asset('ja'), null, 2)} \n`);
  await expect(
    validateCompatibilityIndex(legacy, compatibility, current, async () => raw),
  ).rejects.toThrow('body hash mismatch');
});

test('rejects a compatibility record without full assets', async () => {
  const current: FullIndex = { schemaVersion: 1, assets: [] };
  await expect(
    validateCompatibilityIndex(legacy, compatibility, current, async () => bytes({})),
  ).rejects.toThrow('incomplete');
});

test('rejects duplicated or missing locales', async () => {
  const current = index();
  current.assets[1] = {
    ...current.assets[1]!,
    locale: current.assets[0]!.locale,
    path: 'compat.ja.json',
  };
  await expect(
    validateCompatibilityIndex(legacy, compatibility, current, async (path) =>
      assetBytes(path.split('.')[1]!),
    ),
  ).rejects.toThrow('locales are incomplete');
});

test('rejects an incorrect path or embedded identity', async () => {
  const current = index();
  current.assets[0] = { ...current.assets[0]!, path: 'compat.wrong.json' };
  await expect(
    validateCompatibilityIndex(legacy, compatibility, current, async (path) =>
      assetBytes(path.split('.')[1]!),
    ),
  ).rejects.toThrow('path mismatch');

  const identityIndex = index();
  identityIndex.assets[0]!.bodyHash = bodyHash({
    ...asset('ja'),
    unit: { id: 'fundamentals.other', title: 'Other' },
  });
  await expect(
    validateCompatibilityIndex(legacy, compatibility, identityIndex, async () =>
      assetBytes('ja', { ...asset('ja'), unit: { id: 'fundamentals.other', title: 'Other' } }),
    ),
  ).rejects.toThrow('identity mismatch');
});
