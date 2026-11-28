import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { imageForSlot, imagePlacement, imagePlacementsFor, imageSlot } from '../src/images/catalog.ts';
import type { Locale } from '../src/locales.ts';
import {
  qualificationExamHref,
  type qualificationLearningRoute,
  qualificationSlideHref,
  qualificationUnitHref,
} from '../src/qualificationLearning/routes.ts';
import { qualificationSlides } from '../src/qualificationLearning/slideSteps.ts';
import type { StudyUnit } from '../src/qualificationLearning/types.ts';

export async function checkQualificationSlideEntry(
  locale: Locale,
  route: NonNullable<ReturnType<typeof qualificationLearningRoute>>,
  publicHtml: string,
  sitemap: string,
) {
  const unitIds = Object.keys(route.course.units);
  const nextUnitId = route.unitId ? unitIds[unitIds.indexOf(route.unitId) + 1] : undefined;
  const nextHref = nextUnitId
    ? qualificationUnitHref(locale, route.courseId, nextUnitId)
    : qualificationExamHref(locale, route.courseId);
  assert(publicHtml.includes(`href="${nextHref}"`), nextHref);
  if (!route.unitId) {
    for (const unitId of unitIds) {
      const path = qualificationSlideHref(locale, route.courseId, unitId);
      assert(publicHtml.includes(`href="${path}"`), path);
    }
    return;
  }
  const path = qualificationSlideHref(locale, route.courseId, route.unitId);
  assert(publicHtml.includes(`href="${path}"`), path);
  const slideHtml = await readFile(join('dist', path, 'index.html'), 'utf8');
  assert(slideHtml.includes('<meta name="robots" content="noindex, nofollow">'), path);
  assert(!slideHtml.includes('<link rel="canonical"') && !sitemap.includes(path), path);
}

export function checkQualificationSlideSteps(
  locale: Locale,
  courseId: string,
  unit: StudyUnit,
  path: string,
) {
  const checkpoints = imagePlacementsFor(imageSlot('qualification-checkpoint', courseId, unit.id));
  for (const slot of checkpoints) {
    const checkpointId = slot.split('/').at(-1);
    const placement = imagePlacement(slot);
    assert(
      unit.checkpoints.some(({ id }) => id === checkpointId),
      slot,
    );
    assert(
      placement?.asset &&
        unit.sections.some(
          ({ id }) =>
            imagePlacement(imageSlot('qualification', courseId, unit.id, id))?.asset === placement.asset,
        ),
      slot,
    );
    assert.equal(imageForSlot(slot, locale)?.language, locale === 'ja' ? 'ja' : 'en', slot);
  }
  const slides = qualificationSlides(unit, locale);
  assert.equal(new Set(slides.map(({ id }) => id)).size, slides.length, path);
  assert.deepEqual(
    slides.flatMap((slide) => (slide.kind === 'reading' ? slide.paragraphs : [])),
    unit.sections.flatMap(({ paragraphs }) => paragraphs),
    path,
  );
  assert.deepEqual(
    slides.flatMap((slide) => (slide.kind === 'checkpoint' ? [slide.question.id] : [])),
    unit.checkpoints.map(({ id }) => id),
    path,
  );
}
