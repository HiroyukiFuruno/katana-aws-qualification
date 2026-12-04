import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '../..');
const sourcePublic = resolve(root, 'public');
const fixturePublic = resolve(root, 'test-results/progress/archived-index-fixture/public');

rmSync(fixturePublic, { recursive: true, force: true });
mkdirSync(fixturePublic, { recursive: true });
cpSync(sourcePublic, fixturePublic, { recursive: true });
const indexPaths = [
  resolve(fixturePublic, 'fundamentals/delivery/index.json'),
  ...readdirSync(resolve(fixturePublic, 'translations'), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) =>
      resolve(fixturePublic, 'translations', entry.name, 'fundamentals/delivery/index.json'),
    )
    .filter((path) => existsSync(path)),
];

const archivedUnitId = 'fundamentals.cloud-concepts';
const fixtureMode = process.env.KAQ_PROGRESS_FIXTURE;
if (fixtureMode === 'archived-record-corrupt') {
  const legacyIndexPath = resolve(fixturePublic, 'fundamentals/delivery/legacy-full-index.json');
  const legacyIndex = JSON.parse(readFileSync(legacyIndexPath, 'utf8')) as {
    assets: Array<{ unitId: string; path: string }>;
  };
  const legacyAsset = legacyIndex.assets.find((asset) => asset.unitId === archivedUnitId);
  if (!legacyAsset) throw new Error(`Missing historical asset: ${archivedUnitId}`);
  const legacyPath = resolve(fixturePublic, 'fundamentals/delivery/legacy-full', legacyAsset.path);
  const body = JSON.parse(readFileSync(legacyPath, 'utf8')) as Record<string, unknown>;
  writeFileSync(legacyPath, `${JSON.stringify({ ...body, title: 'corrupted historical fixture' })}\n`);
}

if (fixtureMode === 'archived-index-missing') {
  for (const indexPath of indexPaths) {
    const index = JSON.parse(readFileSync(indexPath, 'utf8')) as {
      units: Array<{
        [key: string]: unknown;
        unitId: string;
        slug: string;
        order: number;
        prerequisiteIds?: string[];
        next?: string;
      }>;
    };
    const removed = index.units.find((unit) => unit.unitId === archivedUnitId);
    if (!removed) throw new Error(`Missing archived fixture unit: ${archivedUnitId}`);
    const units = index.units
      .filter((unit) => unit.unitId !== archivedUnitId)
      .map((unit) => ({
        ...unit,
        prerequisiteIds: unit.prerequisiteIds?.filter((id) => id !== archivedUnitId),
        next: unit.next === archivedUnitId ? undefined : unit.next,
      }));
    units.push({
      ...removed,
      // indexからunit自体を除外しつつ、parserの12単元・順序契約を満たす。
      unitId: 'fundamentals.synthetic-retained-placeholder',
      slug: 'synthetic-retained-placeholder',
      prerequisiteIds: [],
      next: undefined,
    });
    writeFileSync(indexPath, `${JSON.stringify({ ...index, units })}\n`);
  }
}

export { fixturePublic };
