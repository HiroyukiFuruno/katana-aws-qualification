import { qualificationProgressPrefix } from '../learningStorage.ts';
import { qualificationSlides } from './slideSteps.ts';
import { decodeQualificationProgress, type QualificationProgress } from './progressCodec.ts';
import type { StudyUnit } from './types.ts';

export type QualificationJapaneseResolver = (
  courseId: string,
  unitId: string,
) => { unit: Pick<StudyUnit, 'checkpoints' | 'sections'>; stepIds?: readonly string[] } | undefined;
const identity = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const record = (value: unknown): value is Record<string, unknown> =>
  !!value && typeof value === 'object' && !Array.isArray(value);
const invalid = (message = 'Invalid qualification progress export.'): never => {
  throw new Error(message);
};

export function qualificationKeyIdentity(key: string) {
  if (!key.startsWith(qualificationProgressPrefix)) return;
  const parts = key.slice(qualificationProgressPrefix.length).split('.');
  if (parts.length !== 2 || !parts.every((part) => identity.test(part))) invalid();
  return { courseId: parts[0], unitId: parts[1] };
}

export function readQualificationProgress(
  raw: unknown,
  resolve: QualificationJapaneseResolver,
  courseId: string,
  unitId: string,
): QualificationProgress {
  const found = resolve(courseId, unitId);
  if (!record(raw) || typeof raw.stepId !== 'string' || !record(raw.responses)) invalid();
  const input = raw as Record<string, unknown> & { stepId: string; responses: Record<string, unknown> };
  const entries = Object.entries(input.responses);
  if (entries.length > 256) invalid('Invalid qualification response.');
  for (const [id, value] of entries) {
    if (
      id.length < 1 ||
      id.length > 240 ||
      !record(value) ||
      !Array.isArray(value.selected) ||
      value.selected.length > 32 ||
      !value.selected.every(
        (choice) => typeof choice === 'string' && choice.length >= 1 && choice.length <= 80,
      ) ||
      new Set(value.selected).size !== value.selected.length ||
      typeof value.submitted !== 'boolean' ||
      typeof value.signature !== 'string' ||
      !/^v1-[0-9a-f]{16}$/.test(value.signature)
    )
      invalid('Invalid qualification response.');
  }
  const sanitized = () =>
    ({
      stepId: input.stepId,
      responses: Object.fromEntries(
        entries.map(([id, value]) => {
          const response = value as Record<string, unknown>;
          return [
            id,
            {
              selected: [...(response.selected as string[])],
              submitted: response.submitted,
              signature: response.signature,
            },
          ];
        }),
      ),
    }) as QualificationProgress;
  if (!found) return sanitized();
  const steps = [
    ...(found.stepIds ?? qualificationSlides(found.unit as StudyUnit, 'ja').map(({ id }) => id)),
    input.stepId,
  ];
  decodeQualificationProgress(input, found.unit, [...new Set(steps)]);
  return sanitized();
}

export function readGuestQualificationRecord(
  raw: string | null,
  resolve: QualificationJapaneseResolver,
  courseId: string,
  unitId: string,
) {
  if (raw === null) return;
  let value: unknown;
  try {
    value = JSON.parse(raw);
  } catch {
    invalid();
  }
  if (
    !record(value) ||
    typeof value.revision !== 'number' ||
    !Number.isSafeInteger(value.revision) ||
    value.revision < 1
  )
    invalid();
  const item = value as Record<string, unknown> & { revision: number };
  return {
    courseId,
    unitId,
    revision: item.revision,
    progress: readQualificationProgress(item.progress, resolve, courseId, unitId),
  };
}
