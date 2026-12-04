import { legacyRecordAssets } from './legacyRecordData';
import { readLessonRecordAsset } from './recordAsset';

export function isLegacyLessonVersion(unitId: string, contentVersion: string) {
  return legacyRecordAssets.assets.some(
    (asset) => asset.unit.id === unitId && asset.contentVersion === contentVersion,
  );
}

export async function legacyLessonRecord(unitId: string, contentVersion: string) {
  const asset = legacyRecordAssets.assets.find(
    (asset) => asset.unit.id === unitId && asset.contentVersion === contentVersion,
  );
  return asset && readLessonRecordAsset(asset, unitId, contentVersion);
}
