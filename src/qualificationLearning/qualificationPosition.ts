import type { Locale } from '../locales';
import type { ParagraphManifest } from './qualificationManifest';
import { qualificationSlides } from './slideSteps';
import type { StudyUnit } from './types';

export type { ParagraphManifest } from './qualificationManifest';
export {
  applyParagraphManifest,
  createParagraphManifest,
  paragraphManifestFor,
  readParagraphManifest,
  serializeParagraphManifest,
} from './qualificationManifest';

export type QualificationPosition =
  | { kind: 'paragraph'; sectionId: string; paragraph: number; paragraphId?: string }
  | { kind: 'checkpoint'; questionId: string };
export function positionKey(position: QualificationPosition) {
  return position.kind === 'paragraph'
    ? `paragraph:${position.sectionId}:${position.paragraphId ?? `legacy-${position.paragraph}`}`
    : `checkpoint:${position.questionId}`;
}
export function canonicalPosition(
  unit: StudyUnit,
  stepId: string,
  manifest: ParagraphManifest,
): QualificationPosition | undefined {
  if (!manifest) throw new Error('Paragraph manifest is required.');
  const [head, suffix] = stepId.split('/');
  const section = unit.sections.find(({ id }) => id === head);
  if (section) {
    const paragraph = suffix ? Number(suffix) : 1;
    const manifestSection = manifest.sections.find((item) => item.sectionId === head);
    const paragraphEntry = manifestSection?.paragraphs[paragraph - 1];
    if (
      Number.isSafeInteger(paragraph) &&
      paragraph >= 1 &&
      paragraph <= section.paragraphs.length &&
      paragraphEntry?.status === 'active'
    )
      return {
        kind: 'paragraph',
        sectionId: head,
        paragraph,
        paragraphId: paragraphEntry.id,
      };
    return undefined;
  }
  if (stepId.startsWith('check/')) {
    const questionId = stepId.slice('check/'.length);
    if (unit.checkpoints.some(({ id }) => id === questionId)) return { kind: 'checkpoint', questionId };
  }
  return undefined;
}
export function positionOrder(unit: StudyUnit, position: QualificationPosition) {
  let order = 0;
  for (const section of unit.sections) {
    if (position.kind === 'paragraph' && section.id === position.sectionId)
      return order + position.paragraph - 1;
    order += section.paragraphs.length;
  }
  if (position.kind === 'checkpoint') {
    const index = unit.checkpoints.findIndex(({ id }) => id === position.questionId);
    if (index >= 0) return order + index;
  }
  return undefined;
}
export function stepIdForReached(
  unit: StudyUnit,
  stepIds: readonly string[],
  reached: readonly string[],
  manifest: ParagraphManifest,
) {
  const reachedSet = new Set(reached);
  const reachedPositions = new Map<string, QualificationPosition>();
  for (const section of manifest.sections)
    section.paragraphs.forEach((paragraph, index) => {
      if (paragraph.status === 'active')
        reachedPositions.set(
          positionKey({
            kind: 'paragraph',
            sectionId: section.sectionId,
            paragraph: index + 1,
            paragraphId: paragraph.id,
          }),
          {
            kind: 'paragraph',
            sectionId: section.sectionId,
            paragraph: index + 1,
            paragraphId: paragraph.id,
          },
        );
    });
  for (const question of unit.checkpoints)
    reachedPositions.set(positionKey({ kind: 'checkpoint', questionId: question.id }), {
      kind: 'checkpoint',
      questionId: question.id,
    });
  let selected: { id: string; order: number } | undefined;
  for (const [key, target] of reachedPositions) {
    if (!reachedSet.has(key)) continue;
    const targetOrder = positionOrder(unit, target);
    if (targetOrder === undefined) continue;
    for (const id of stepIds) {
      const position = canonicalPosition(unit, id, manifest);
      const order = position && positionOrder(unit, position);
      if (
        !position ||
        order === undefined ||
        (position.kind === 'paragraph' &&
          target.kind === 'paragraph' &&
          position.sectionId !== target.sectionId) ||
        (position.kind !== target.kind && target.kind === 'checkpoint') ||
        order > targetOrder ||
        (position.kind === 'checkpoint' && position.questionId !== target.questionId)
      )
        continue;
      if (!selected || order > selected.order) selected = { id, order };
    }
  }
  return selected?.id;
}

export function slideForPosition(unit: StudyUnit, locale: Locale, position: QualificationPosition) {
  const slides = qualificationSlides(unit, locale);
  if (position.kind === 'checkpoint')
    return slides.find(({ id }) => id === `check/${position.questionId}`)?.id;
  let paragraph = 0;
  for (const slide of slides) {
    if (slide.kind !== 'reading' || slide.section.id !== position.sectionId) continue;
    const start = paragraph + 1;
    paragraph += slide.paragraphs.length;
    if (position.paragraph >= start && position.paragraph <= paragraph) return slide.id;
  }
  return undefined;
}
