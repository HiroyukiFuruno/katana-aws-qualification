import type { DeliveryUnitAsset } from '../delivery/artifactTypes';
import type { LessonServices } from './services';
import type { LessonSnapshot } from './types';

export type Loaded = {
  asset: DeliveryUnitAsset;
  snapshot: LessonSnapshot;
  services: LessonServices;
  version: number;
};

type AssetScope = {
  contentVersion?: string;
  services: LessonServices;
  unitId: string;
  version: number;
};

export function replaceLoadedAsset(
  current: Loaded | undefined,
  asset: DeliveryUnitAsset,
  scope: AssetScope,
): Loaded | undefined {
  if (
    !current ||
    current.services !== scope.services ||
    current.asset.unit.id !== scope.unitId ||
    asset.unit.id !== scope.unitId ||
    current.version !== scope.version ||
    current.asset.contentVersion !== asset.contentVersion ||
    (scope.contentVersion !== undefined && current.asset.contentVersion !== scope.contentVersion)
  )
    return current;
  return { ...current, asset };
}
