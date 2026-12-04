import type { Locale } from '../locales';
import { studyCheckpointSignature } from './progressCodec';
import {
  type ParagraphManifest,
  positionKey,
  type QualificationPosition,
} from './qualificationPosition';
import { qualificationSlides } from './slideSteps';
import type { StudyUnit } from './types';

export type QualificationCatalog = {
  version: 1;
  courseId: string;
  unitId: string;
  locale: Locale;
  fingerprint: string;
  positions: Array<{ key: string; position: QualificationPosition; order: number; fingerprint: string }>;
  slides: Array<{ id: string; keys: string[] }>;
};
const stableJson = (value: unknown): string =>
  Array.isArray(value)
    ? `[${value.map(stableJson).join(',')}]`
    : value && typeof value === 'object'
      ? `{${Object.entries(value as Record<string, unknown>)
          .sort(([left], [right]) => left.localeCompare(right))
          .map(([key, item]) => `${JSON.stringify(key)}:${stableJson(item)}`)
          .join(',')}}`
      : JSON.stringify(value);
async function fingerprint(value: unknown) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(stableJson(value)));
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}
function positionFingerprint(unit: StudyUnit, position: QualificationPosition) {
  if (position.kind === 'paragraph') return '';
  const question = unit.checkpoints.find(({ id }) => id === position.questionId);
  if (!question) throw new Error('Canonical question is missing.');
  return studyCheckpointSignature(question);
}
export async function buildQualificationCatalog(
  courseId: string,
  unitId: string,
  unit: StudyUnit,
  locale: Locale,
  manifest: ParagraphManifest,
  fingerprintUnit: StudyUnit,
): Promise<QualificationCatalog> {
  if (!manifest) throw new Error('Paragraph manifest is required.');
  for (const section of unit.sections) {
    const saved = manifest.sections.find(({ sectionId }) => sectionId === section.id);
    if (!saved || saved.paragraphs.length < section.paragraphs.length)
      throw new Error('Paragraph manifest does not cover the unit.');
    if (saved.paragraphs.slice(0, section.paragraphs.length).some(({ status }) => status !== 'active'))
      throw new Error('Paragraph manifest does not cover the unit.');
  }
  const positions: QualificationCatalog['positions'] = [];
  let order = 0;
  for (const section of unit.sections)
    for (let paragraph = 1; paragraph <= section.paragraphs.length; paragraph += 1) {
      const position = {
        kind: 'paragraph' as const,
        sectionId: section.id,
        paragraph,
        paragraphId: manifest?.sections.find(({ sectionId }) => sectionId === section.id)?.paragraphs[
          paragraph - 1
        ]?.id,
      };
      positions.push({
        key: positionKey(position),
        position,
        order: order++,
        fingerprint: '',
      });
    }
  for (const question of unit.checkpoints) {
    const position = { kind: 'checkpoint' as const, questionId: question.id };
    positions.push({
      key: positionKey(position),
      position,
      order: order++,
      fingerprint: studyCheckpointSignature(question),
    });
  }
  const slides = qualificationSlides(unit, locale).map((slide) => ({
    id: slide.id,
    keys:
      slide.kind === 'checkpoint'
        ? [positionKey({ kind: 'checkpoint', questionId: slide.question.id })]
        : positions
            .filter(
              ({ position }) => position.kind === 'paragraph' && position.sectionId === slide.section.id,
            )
            .slice(
              slide.id.includes('/') ? Number(slide.id.split('/')[1]) - 1 : 0,
              (slide.id.includes('/') ? Number(slide.id.split('/')[1]) - 1 : 0) +
                slide.paragraphs.length,
            )
            .map(({ key }) => key),
  }));
  const withFingerprints = await Promise.all(
    positions.map(async (entry) => ({
      ...entry,
      fingerprint: positionFingerprint(fingerprintUnit, entry.position),
    })),
  );
  return {
    version: 1,
    courseId,
    unitId,
    locale,
    fingerprint: await fingerprint({ courseId, unitId, positions: withFingerprints }),
    positions: withFingerprints,
    slides,
  };
}
export function resolveCatalog(catalog: QualificationCatalog | undefined, key: string) {
  return catalog?.positions.find((position) => position.key === key);
}
