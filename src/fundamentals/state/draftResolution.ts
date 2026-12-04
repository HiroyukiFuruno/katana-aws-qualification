import { object, text, uuid } from './codecPrimitives';

export function readDraftResolution(raw: unknown, unitId: string) {
  const row = object(raw, 'fundamentals draft resolution');
  const status = text(row.status, 'fundamentals draft resolution.status');
  if (!['none', 'ready', 'conflict', 'inconsistent'].includes(status) || row.unitId !== unitId) {
    throw new Error('Invalid fundamentals draft resolution.');
  }
  if (!Array.isArray(row.candidates)) throw new Error('Invalid fundamentals draft candidates.');
  const candidates = row.candidates.map((value) => {
    const candidate = object(value, 'fundamentals draft candidate');
    return {
      sessionId: uuid(candidate.sessionId, 'fundamentals draft candidate.sessionId'),
      unitId: text(candidate.unitId, 'fundamentals draft candidate.unitId'),
      contentVersion: text(candidate.contentVersion, 'fundamentals draft candidate.contentVersion'),
    };
  });
  if (candidates.some((candidate) => candidate.unitId !== unitId)) {
    throw new Error('Invalid fundamentals draft candidate unit.');
  }
  if (
    (status === 'none' && candidates.length !== 0) ||
    (status === 'ready' && candidates.length !== 1)
  ) {
    throw new Error('Invalid fundamentals draft candidate count.');
  }
  return { status, candidates };
}
