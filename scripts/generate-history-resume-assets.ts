import { readFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import compatibilityManifest from '../src/fundamentals/delivery/compatibilityRecordAssets.json' with {
  type: 'json',
};
import {
  bodyHash,
  type FullIndex,
  type Manifest,
  serialized,
  validateCompatibilityIndex,
} from './history-resume-assets';
import { buildFull, loadMissingDelivery } from './history-resume-generator-core';
import type { HistoricalDelivery, LOCALES } from './history-resume-prototype';
import { writeAdditionalAssets } from './history-resume-writer';

const manifestPath = new URL('../src/fundamentals/delivery/legacyRecordAssets.json', import.meta.url);
const fullOutputDirectory = new URL('../public/fundamentals/delivery/legacy-full/', import.meta.url);
const fullIndexPath = new URL('../public/fundamentals/delivery/legacy-full-index.json', import.meta.url);

const writeMode = process.argv.includes('--write');
if (!writeMode && !process.argv.includes('--check'))
  throw new Error('Specify exactly one mode: --check or --write.');
if (writeMode && process.argv.includes('--check'))
  throw new Error('Specify exactly one mode: --check or --write.');
const manifest = JSON.parse(await readFile(manifestPath, 'utf8')) as Manifest;
const fullAssets = await buildFull(manifest);
const legacyIndex: FullIndex = {
  schemaVersion: 1,
  assets: fullAssets.map((asset) => ({
    contentHash: asset.contentHash,
    bodyHash: bodyHash(asset),
    contentVersion: asset.contentVersion,
    locale: asset.locale,
    path: `${asset.unitId.replace('fundamentals.', '')}.${asset.contentVersion}.${asset.locale}.json`,
    unitId: asset.unitId,
  })),
};
const initialIndexBytes = await readFile(fullIndexPath);
const currentIndex = JSON.parse(new TextDecoder().decode(initialIndexBytes)) as FullIndex;
const currentKeys = new Set(
  currentIndex.assets.map(({ unitId, contentVersion }) => `${unitId}\0${contentVersion}`),
);
const availableCompatibilityManifest: Manifest = {
  assets: compatibilityManifest.assets,
};
const missingCompatibility = availableCompatibilityManifest.assets.filter(
  ({ unit, contentVersion }) => !currentKeys.has(`${unit.id}\0${contentVersion}`),
);
const loadMissingOrRetained = (
  unitId: string,
  contentVersion: string,
  locale: (typeof LOCALES)[number],
): HistoricalDelivery => {
  const path = new URL(
    `${unitId.replace('fundamentals.', '')}.${contentVersion}.${locale}.json`,
    fullOutputDirectory,
  );
  try {
    return JSON.parse(readFileSync(path, 'utf8')) as HistoricalDelivery;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
    return loadMissingDelivery(unitId, contentVersion, locale);
  }
};
const additionalAssets = await buildFull({ assets: missingCompatibility }, loadMissingOrRetained);
const additionalIndex: FullIndex['assets'] = additionalAssets.map((asset) => ({
  contentHash: asset.contentHash,
  bodyHash: bodyHash(asset),
  contentVersion: asset.contentVersion,
  locale: asset.locale,
  path: `${asset.unitId.replace('fundamentals.', '')}.${asset.contentVersion}.${asset.locale}.json`,
  unitId: asset.unitId,
}));
const generatedBytes = new Map(
  additionalAssets.map((asset) => [
    `${asset.unitId.replace('fundamentals.', '')}.${asset.contentVersion}.${asset.locale}.json`,
    new TextEncoder().encode(serialized(asset)),
  ]),
);
const expectedIndex: FullIndex = {
  schemaVersion: 1,
  assets: [...currentIndex.assets, ...additionalIndex],
};
await validateCompatibilityIndex(
  manifest,
  availableCompatibilityManifest,
  expectedIndex,
  async (path) =>
    generatedBytes.get(path) ?? new Uint8Array(await readFile(new URL(path, fullOutputDirectory))),
);
const fullIndex: FullIndex = {
  schemaVersion: 1,
  assets: (() => {
    const compatibilityKeys = new Set(
      compatibilityManifest.assets.map(({ unit, contentVersion }) => `${unit.id}\0${contentVersion}`),
    );
    return [
      ...legacyIndex.assets,
      ...currentIndex.assets.filter(({ unitId, contentVersion }) =>
        compatibilityKeys.has(`${unitId}\0${contentVersion}`),
      ),
      ...additionalIndex,
    ];
  })(),
};
if (process.argv.includes('--check')) {
  if (serialized(currentIndex) !== serialized(fullIndex))
    throw new Error('Historical full asset index is stale. Run the generator.');
  await Promise.all(
    fullAssets.map(async (asset) => {
      const path = new URL(
        `${asset.unitId.replace('fundamentals.', '')}.${asset.contentVersion}.${asset.locale}.json`,
        fullOutputDirectory,
      );
      if ((await readFile(path, 'utf8')) !== serialized(asset))
        throw new Error(`Historical full asset is stale: ${path.pathname}`);
    }),
  );
} else {
  await writeAdditionalAssets({
    assets: additionalAssets,
    directory: fullOutputDirectory,
    index: fullIndexPath,
    initialIndexBytes,
    indexBytes: new TextEncoder().encode(serialized(fullIndex)),
    validate: () =>
      validateCompatibilityIndex(
        manifest,
        availableCompatibilityManifest,
        expectedIndex,
        async (path) => new Uint8Array(await readFile(new URL(path, fullOutputDirectory))),
      ),
  });
}
