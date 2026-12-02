import { type Locale, localePath } from '../locales.ts';
import localized from './catalog.json' with { type: 'json' };
import type { StudyMetadata, StudyPrerequisite } from './types.ts';

const catalog: StudyMetadata = localized;
const pathFor = (courseId: string) => `study/${courseId}/learn`;

export const qualificationLearningPages = Object.entries(catalog.ja).flatMap(([courseId, course]) => [
  pathFor(courseId),
  ...Object.keys(course.units).map((unitId) => `${pathFor(courseId)}/${unitId}`),
]);

export const qualificationSlidePages = qualificationLearningPages
  .filter((page) => page.split('/').length === 4)
  .map((page) => `${page}/slides`);

export function qualificationUnitHref(locale: Locale, courseId: string, unitId: string) {
  return localePath(locale, `${pathFor(courseId)}/${unitId}`);
}

export function qualificationSlideHref(
  locale: Locale,
  courseId: string,
  unitId: string,
  stepId?: string,
) {
  const path = `${qualificationUnitHref(locale, courseId, unitId)}slides/`;
  return stepId ? `${path}?${new URLSearchParams({ step: stepId })}` : path;
}

export function qualificationExamHref(locale: Locale, courseId: string) {
  return `${localePath(locale, `study/${courseId}`)}?mode=exam`;
}

export function qualificationPrerequisitePath(locale: Locale, { slug, courseId }: StudyPrerequisite) {
  if (!courseId) return localePath(locale, `study/fundamentals/${slug}`);
  const root = pathFor(courseId);
  return localePath(locale, slug ? `${root}/${slug}` : root);
}

export function qualificationLearningPath(locale: Locale, courseId: string) {
  return catalog[locale][courseId] ? localePath(locale, pathFor(courseId)) : undefined;
}

export function qualificationLearningRoute(locale: Locale, page: string) {
  const parts = page.split('/');
  const [section, courseId, mode, unitId, suffix] = parts;
  const slides = parts.length === 5 && suffix === 'slides' && Boolean(unitId);
  if (section !== 'study' || mode !== 'learn' || (parts.length > 4 && !slides)) return undefined;
  const course = catalog[locale][courseId];
  if (!course) return undefined;
  const unit = unitId ? course.units[unitId] : undefined;
  if (unitId && !unit) return undefined;
  return {
    page: pathFor(courseId),
    courseId,
    course,
    unitId,
    slides,
    title: unit ? `${unit.title} | ${course.title}` : course.title,
    description: unit?.objective ?? course.description,
  };
}
