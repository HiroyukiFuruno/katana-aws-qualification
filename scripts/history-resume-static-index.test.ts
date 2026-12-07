import { expect, test } from 'bun:test';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { parseLegacyFullIndex } from '../src/fundamentals/delivery/legacyFullAsset';
import legacy from '../src/fundamentals/delivery/legacyRecordAssets.json';

const index = parseLegacyFullIndex(
  JSON.parse(
    readFileSync(
      new URL('../public/fundamentals/delivery/legacy-full-index.json', import.meta.url),
      'utf8',
    ),
  ),
);
const unitVersions = new Set(
  index.assets.map(({ unitId, contentVersion }) => `${unitId}:${contentVersion}`),
);

test('checks the historical index and rejects duplicate identities', () => {
  expect(index.assets).toHaveLength(220);
  expect(unitVersions).toHaveLength(22);
  expect(new Set(index.assets.map(({ locale }) => locale))).toEqual(
    new Set(['ja', 'de', 'en', 'es', 'fr', 'it', 'ko', 'pt', 'zh-CN', 'zh-TW']),
  );
  const identities = new Set(
    index.assets.map(({ unitId, contentVersion, locale }) => `${unitId}:${contentVersion}:${locale}`),
  );
  expect(identities.size).toBe(index.assets.length);
  expect(() => parseLegacyFullIndex({ ...index, assets: [...index.assets, index.assets[0]] })).toThrow(
    'Historical full delivery index is invalid.',
  );
  expect(legacy.assets).toHaveLength(19);
});

for (const key of unitVersions) {
  test(`matches historical delivery hashes for ${key}`, () => {
    const assets = index.assets.filter(
      ({ unitId, contentVersion }) => `${unitId}:${contentVersion}` === key,
    );
    expect(assets).toHaveLength(10);
    for (const reference of assets) {
      const bytes = readFileSync(
        new URL(`../public/fundamentals/delivery/legacy-full/${reference.path}`, import.meta.url),
      );
      expect(createHash('sha256').update(bytes).digest('hex')).toBe(reference.bodyHash);
    }
  });
}
