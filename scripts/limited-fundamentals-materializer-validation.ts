type Json = Record<string, unknown>;
type Evidence = {
  locale: string;
  path: string;
  unitHash: string;
  review: { status: 'pass'; model: string; thread: string };
  natural: Json;
};

function unitId(value: unknown) {
  if (!value || typeof value !== 'object') return undefined;
  const record = value as Json;
  const review = record.review;
  if (review && typeof review === 'object') {
    const nested = (review as Json).review;
    if (nested && typeof nested === 'object' && typeof (nested as Json).id === 'string')
      return (nested as Json).id;
  }
  return typeof record.id === 'string' ? record.id : undefined;
}

export function assertFreshEvidence(entry: Evidence, existing: Json) {
  if (entry.review?.status !== 'pass' || !entry.review.model || !entry.review.thread)
    throw new Error(`${entry.locale}/${entry.path}: fresh review provenance is required.`);
  const units = Array.isArray(existing.units) ? existing.units : [];
  const old = units.find((unit) => unitId(unit) === 'fund-network-101') as Json | undefined;
  if (old && (old.model === entry.review.model || old.thread === entry.review.thread))
    throw new Error(`${entry.locale}/${entry.path}: old provenance was reused.`);
  if (!entry.natural || typeof entry.natural !== 'object')
    throw new Error(`${entry.locale}/${entry.path}: missing natural manifest.`);
  const updatedUnits = Array.isArray(entry.natural.units) ? entry.natural.units : [];
  const targetIndex = updatedUnits.findIndex((unit) => (unit as Json).hash === entry.unitHash);
  if (targetIndex < 0)
    throw new Error(`${entry.locale}/${entry.path}: target unit evidence is missing.`);
  const target = updatedUnits[targetIndex] as Json;
  if (target.hash !== entry.unitHash)
    throw new Error(`${entry.locale}/${entry.path}: target unit hash mismatch.`);
  const unchanged = units.filter((_, index) => index !== targetIndex);
  const retained = updatedUnits.filter((_, index) => index !== targetIndex);
  if (JSON.stringify(unchanged) !== JSON.stringify(retained))
    throw new Error(`${entry.locale}/${entry.path}: unrelated provenance changed.`);
}
