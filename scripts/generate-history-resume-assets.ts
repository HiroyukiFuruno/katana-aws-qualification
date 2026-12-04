import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import {
  type HistoricalDelivery,
  LOCALES,
  loadHistoricalDeliveryFromSource,
} from './history-resume-prototype';

const manifestPath = new URL('../src/fundamentals/delivery/legacyRecordAssets.json', import.meta.url);
const outputPath = new URL('../public/fundamentals/delivery/legacy-final.json', import.meta.url);
const fullOutputDirectory = new URL('../public/fundamentals/delivery/legacy-full/', import.meta.url);
const fullIndexPath = new URL('../public/fundamentals/delivery/legacy-full-index.json', import.meta.url);

type Manifest = {
  assets: { unit: { id: string }; contentVersion: string; contentHash: string }[];
};

type LegacyFinalAsset = {
  contentHash: string;
  contentVersion: string;
  checkpoints: Record<(typeof LOCALES)[number], HistoricalDelivery['checkpoints']>;
  finalQuestions: Record<(typeof LOCALES)[number], HistoricalDelivery['finalQuestions']>;
  unitId: string;
};
type LegacyFullAsset = {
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

function serialized(value: unknown) {
  return `${JSON.stringify(value, null, 2)}\n`;
}
function bodyHash(value: unknown) {
  return createHash('sha256')
    .update(Buffer.from(serialized(value), 'utf8'))
    .digest('hex');
}

async function build() {
  const manifest = JSON.parse(await readFile(manifestPath, 'utf8')) as Manifest;
  const assets: LegacyFinalAsset[] = [];
  for (const reference of manifest.assets) {
    const delivery = Object.fromEntries(
      LOCALES.map((locale) => [
        locale,
        loadHistoricalDeliveryFromSource(reference.unit.id, reference.contentVersion, locale),
      ]),
    ) as Record<(typeof LOCALES)[number], HistoricalDelivery>;
    assets.push({
      contentHash: reference.contentHash,
      contentVersion: reference.contentVersion,
      checkpoints: Object.fromEntries(
        LOCALES.map((locale) => [locale, delivery[locale].checkpoints]),
      ) as LegacyFinalAsset['checkpoints'],
      finalQuestions: Object.fromEntries(
        LOCALES.map((locale) => [locale, delivery[locale].finalQuestions]),
      ) as LegacyFinalAsset['finalQuestions'],
      unitId: reference.unit.id,
    });
  }
  return { schemaVersion: 1, assets };
}

async function buildFull(manifest: Manifest) {
  const assets: LegacyFullAsset[] = [];
  for (const reference of manifest.assets) {
    for (const locale of LOCALES) {
      const delivery = loadHistoricalDeliveryFromSource(
        reference.unit.id,
        reference.contentVersion,
        locale,
      );
      assets.push({
        contentHash: reference.contentHash,
        contentVersion: reference.contentVersion,
        finalPolicy: delivery.finalPolicy,
        checkpoints: delivery.checkpoints,
        finalQuestions: delivery.finalQuestions,
        locale,
        steps: delivery.steps,
        timing: delivery.timing,
        totalSteps: delivery.steps.length,
        unit: delivery.unit,
        unitId: reference.unit.id,
      });
    }
  }
  return assets;
}

const manifest = JSON.parse(await readFile(manifestPath, 'utf8')) as Manifest;
const output = serialized(await build());
const fullAssets = await buildFull(manifest);
const fullIndex = {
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
if (process.argv.includes('--check')) {
  const current = await readFile(outputPath, 'utf8');
  if (current !== output) throw new Error('Historical final assets are stale. Run the generator.');
  const currentIndex = await readFile(fullIndexPath, 'utf8');
  if (currentIndex !== serialized(fullIndex))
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
  await writeFile(outputPath, output, 'utf8');
  await mkdir(fullOutputDirectory, { recursive: true });
  await writeFile(fullIndexPath, serialized(fullIndex), 'utf8');
  await Promise.all(
    fullAssets.map((asset) =>
      writeFile(
        new URL(
          `${asset.unitId.replace('fundamentals.', '')}.${asset.contentVersion}.${asset.locale}.json`,
          fullOutputDirectory,
        ),
        serialized(asset),
        'utf8',
      ),
    ),
  );
}
