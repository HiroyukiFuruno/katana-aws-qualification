import { expect, test } from 'bun:test';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { parseLegacyFullIndex } from '../src/fundamentals/delivery/legacyFullAsset';
import legacy from '../src/fundamentals/delivery/legacyRecordAssets.json';

test('checks every tracked historical full asset and rejects duplicate identities', () => {
  const index = parseLegacyFullIndex(
    JSON.parse(
      readFileSync(
        new URL('../public/fundamentals/delivery/legacy-full-index.json', import.meta.url),
        'utf8',
      ),
    ),
  );
  expect(index.assets).toHaveLength(190);
  expect(
    new Set(index.assets.map(({ unitId, contentVersion }) => `${unitId}:${contentVersion}`)),
  ).toHaveLength(19);
  expect(new Set(index.assets.map(({ locale }) => locale))).toEqual(
    new Set(['ja', 'de', 'en', 'es', 'fr', 'it', 'ko', 'pt', 'zh-CN', 'zh-TW']),
  );
  const identities = new Set(
    index.assets.map(({ unitId, contentVersion, locale }) => `${unitId}:${contentVersion}:${locale}`),
  );
  expect(identities).toHaveLength(190);
  for (const reference of index.assets) {
    const bytes = readFileSync(
      new URL(`../public/fundamentals/delivery/legacy-full/${reference.path}`, import.meta.url),
    );
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(reference.bodyHash);
  }
  expect(() => parseLegacyFullIndex({ ...index, assets: [...index.assets, index.assets[0]] })).toThrow(
    'Historical full delivery index is invalid.',
  );
  expect(legacy.assets).toHaveLength(19);
});
