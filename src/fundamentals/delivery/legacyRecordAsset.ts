import compatibilityRecordAssets from './compatibilityRecordAssets.json' with { type: 'json' };
import { legacyRecordAssets } from './legacyRecordData';
import { readLessonRecordAsset } from './recordAsset';

const compatibilityRecords = compatibilityRecordAssets.assets;

export function legacyQuestionLocation(questionId: string, revision: number) {
  return legacyQuestionLocations(questionId, revision)[0];
}

export function legacyQuestionLocations(questionId: string, revision: number) {
  const locations = [];
  for (const asset of [...legacyRecordAssets.assets, ...compatibilityRecords]) {
    if (
      [...asset.checkpoints, ...asset.finalQuestions].some(
        (question) => question.id === questionId && question.revision === revision,
      )
    ) {
      locations.push({ contentVersion: asset.contentVersion, unitId: asset.unit.id });
    }
  }
  return locations;
}

export function isLegacyLessonVersion(unitId: string, contentVersion: string) {
  return [...legacyRecordAssets.assets, ...compatibilityRecords].some(
    (asset) => asset.unit.id === unitId && asset.contentVersion === contentVersion,
  );
}

export async function legacyLessonRecord(unitId: string, contentVersion: string) {
  const asset = [...legacyRecordAssets.assets, ...compatibilityRecords].find(
    (asset) => asset.unit.id === unitId && asset.contentVersion === contentVersion,
  );
  return asset && readLessonRecordAsset(asset, unitId, contentVersion);
}
