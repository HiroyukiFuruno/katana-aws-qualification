import type { LegacyFullAsset, Manifest } from './history-resume-assets';
import {
  type HistoricalDelivery,
  LOCALES,
  loadHistoricalDeliveryFromSource,
} from './history-resume-prototype';
import { catalogHash, findSourceJson } from './history-resume-source';
import { validateTranslation } from './history-resume-validation';

export async function buildFull(
  manifest: Manifest,
  loader: (
    unitId: string,
    contentVersion: string,
    locale: (typeof LOCALES)[number],
  ) => HistoricalDelivery = loadHistoricalDeliveryFromSource,
) {
  const assets: LegacyFullAsset[] = [];
  for (const reference of manifest.assets) {
    for (const locale of LOCALES) {
      const delivery = loader(reference.unit.id, reference.contentVersion, locale);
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

export function loadMissingDelivery(
  unitId: string,
  contentVersion: string,
  locale: (typeof LOCALES)[number],
): HistoricalDelivery {
  const prefix = locale === 'ja' ? 'public' : `public/translations/${locale}`;
  const slug = unitId.replace(/^fundamentals\./, '');
  const delivery = findSourceJson(`${prefix}/fundamentals/delivery/`, `${slug}.json`, (value) => {
    const candidate = value as Partial<HistoricalDelivery>;
    return candidate.unit?.id === unitId && candidate.contentVersion === contentVersion;
  }) as HistoricalDelivery;
  const catalog = findSourceJson('public/fundamentals/delivery/', 'trustedCatalog.json', (value) => {
    const candidate = value as {
      units?: { unitId: string; contentVersion: string; contentHash: string }[];
    };
    return (
      candidate.units?.some(
        (unit) =>
          unit.unitId === unitId &&
          unit.contentVersion === contentVersion &&
          unit.contentHash === delivery.contentHash,
      ) === true
    );
  }) as { units: { unitId: string; contentVersion: string; contentHash: string }[] };
  const catalogUnit = catalog.units.find(
    (unit) => unit.unitId === unitId && unit.contentVersion === contentVersion,
  );
  if (!catalogUnit || catalogHash(catalogUnit) !== delivery.contentHash)
    throw new Error(`Historical catalog identity is unavailable: ${unitId}@${contentVersion}`);
  const value = { ...delivery, catalogHash: delivery.contentHash };
  if (locale !== 'ja') validateTranslation(loadMissingDelivery(unitId, contentVersion, 'ja'), value);
  return value;
}
