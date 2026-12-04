import { validQualificationProgressRecord } from './memberProgressRpcCodec';
import type { QualificationProgress } from './progressCodec';

export function sameQualificationJson(left: unknown, right: unknown) {
  const canonical = (value: unknown): string =>
    Array.isArray(value)
      ? `[${value.map(canonical).join(',')}]`
      : value && typeof value === 'object'
        ? `{${Object.entries(value as Record<string, unknown>)
            .sort()
            .map(([key, item]) => `${JSON.stringify(key)}:${canonical(item)}`)
            .join(',')}}`
        : JSON.stringify(value);
  return canonical(left) === canonical(right);
}

export function qualificationImportReceipt(
  value: unknown,
  courseId: string,
  unitId: string,
  expected: { reached: string[]; answers: QualificationProgress['responses'] },
) {
  if (!validQualificationProgressRecord(value, courseId, unitId))
    throw new Error('Invalid qualification import receipt.');
  for (const answer of Object.values(value.progress.answers)) {
    if (answer.revision !== 1)
      throw new Error('Qualification import receipt has invalid answer revision.');
  }
  const actual = {
    reached: value.progress.reached,
    answers: Object.fromEntries(
      Object.entries(value.progress.answers).map(([questionId, answer]) => [
        questionId,
        { selected: answer.selected, submitted: answer.submitted, signature: answer.signature },
      ]),
    ),
  };
  if (!sameQualificationJson(actual, expected))
    throw new Error('Qualification import receipt did not retain the source progress.');
  return value.revision;
}
