export function nextQualificationUnitId(units: Record<string, unknown>, unitId: string) {
  const ids = Object.keys(units);
  return ids.at(ids.indexOf(unitId) + 1);
}
