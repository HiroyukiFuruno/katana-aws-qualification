import type { StudyCheckpointResponse } from './StudyCheckpoint';

function isDraftResponse(value: unknown): value is StudyCheckpointResponse {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.submitted === 'boolean' &&
    Array.isArray(record.selected) &&
    record.selected.every((choice) => typeof choice === 'string') &&
    typeof record.signature === 'string' &&
    (record.pending === undefined || typeof record.pending === 'boolean')
  );
}

export function parseQualificationDrafts(raw: string | null, generation?: number) {
  if (!raw) return {};
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
    const record = value as Record<string, unknown>;
    const source =
      generation === undefined
        ? record
        : record.version === 1 && record.generation === generation && record.drafts
          ? record.drafts
          : {};
    if (!source || typeof source !== 'object' || Array.isArray(source)) return {};
    return Object.fromEntries(
      Object.entries(source)
        .filter(([, response]) => isDraftResponse(response))
        .map(([id, response]) => {
          const valid = response as StudyCheckpointResponse;
          return [
            id,
            {
              selected: [...valid.selected],
              submitted: valid.submitted,
              signature: valid.signature,
              ...(valid.pending === undefined ? {} : { pending: valid.pending }),
            },
          ];
        }),
    );
  } catch {
    return {};
  }
}
