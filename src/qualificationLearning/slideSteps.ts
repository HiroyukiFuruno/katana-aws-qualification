import type { Locale } from '../locales.ts';
import type { StudyCheckpoint, StudySection, StudyUnit } from './types.ts';

type ReadingSlide = {
  id: string;
  kind: 'reading';
  section: StudySection;
  paragraphs: string[];
};
type CheckpointSlide = { id: string; kind: 'checkpoint'; question: StudyCheckpoint };

function readingSlides(
  section: StudySection,
  limit: number,
  separateParagraphs: boolean,
): ReadingSlide[] {
  const slides: ReadingSlide[] = [];
  let previous: ReadingSlide | undefined;
  let length = 0;
  for (const [index, paragraph] of section.paragraphs.entries()) {
    if (
      !previous ||
      (separateParagraphs && previous.paragraphs.length > 0) ||
      length + paragraph.length > limit
    ) {
      previous = {
        id: index === 0 ? section.id : `${section.id}/${index + 1}`,
        kind: 'reading',
        section,
        paragraphs: [],
      };
      slides.push(previous);
      length = 0;
    }
    previous.paragraphs.push(paragraph);
    length += paragraph.length;
  }
  return slides;
}

export function qualificationSlides(unit: StudyUnit, locale: Locale) {
  const limit = ['ja', 'ko', 'zh-CN', 'zh-TW'].includes(locale) ? 340 : 900;
  const separateParagraphs = unit.separateParagraphSlides === true;
  return [
    ...unit.sections.flatMap((section) => readingSlides(section, limit, separateParagraphs)),
    ...unit.checkpoints.map(
      (question): CheckpointSlide => ({
        id: `check/${question.id}`,
        kind: 'checkpoint',
        question,
      }),
    ),
  ];
}

export function qualificationSlideIndex(steps: ReturnType<typeof qualificationSlides>, stepId?: string) {
  if (!stepId) return 0;
  const exact = steps.findIndex(({ id }) => id === stepId);
  if (exact >= 0) return exact;
  const section = stepId.split('/')[0];
  return Math.max(
    0,
    steps.findIndex(({ id }) => id === section),
  );
}
