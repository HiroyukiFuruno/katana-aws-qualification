import type { ParagraphManifest } from './qualificationManifest';
import { canonicalPosition, positionKey, type QualificationPosition } from './qualificationPosition';
import type { StudyUnit } from './types';

export function positionKeysForStep(
  unit: StudyUnit,
  stepIds: readonly string[],
  stepId: string,
  manifest: ParagraphManifest,
) {
  const position = canonicalPosition(unit, stepId, manifest);
  if (!position) return [];
  if (position.kind === 'checkpoint') return [positionKey(position)];
  const next = stepIds
    .map((id) => canonicalPosition(unit, id, manifest))
    .filter(
      (candidate): candidate is Extract<QualificationPosition, { kind: 'paragraph' }> =>
        candidate?.kind === 'paragraph' &&
        candidate.sectionId === position.sectionId &&
        candidate.paragraph > position.paragraph,
    )
    .reduce((value, candidate) => Math.min(value, candidate.paragraph), Number.POSITIVE_INFINITY);
  const section = manifest.sections.find(({ sectionId }) => sectionId === position.sectionId);
  if (!section) return [];
  const end = Number.isFinite(next) ? next : section.paragraphs.length + 1;
  return section.paragraphs.slice(position.paragraph - 1, end - 1).flatMap((paragraph, index) =>
    paragraph.status === 'active'
      ? [
          positionKey({
            kind: 'paragraph',
            sectionId: section.sectionId,
            paragraph: position.paragraph + index,
            paragraphId: paragraph.id,
          }),
          positionKey({
            kind: 'paragraph',
            sectionId: section.sectionId,
            paragraph: position.paragraph + index,
          }),
        ]
      : [],
  );
}
