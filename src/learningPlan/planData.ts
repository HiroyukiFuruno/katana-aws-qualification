import { appliedServiceLessons } from '../applied/serviceLessons/routes';
import { certifications } from '../certifications';
import type { Locale } from '../locales';
import {
  qualificationExamHref,
  qualificationLearningPath,
  qualificationLearningRoute,
  qualificationSlideHref,
} from '../qualificationLearning/routes';
import { qualificationSlides } from '../qualificationLearning/slideSteps';
import type { StudyUnit } from '../qualificationLearning/types';
import { studyEstimateMinutes } from './estimates';
import guides from './guide-sources.json' with { type: 'json' };
import type { Activity } from './planSchedule';

type Domain = { id: string; titleJa: string; weight: number; unitIds: string[] };
export type Guide = {
  guideUrl: string;
  verifiedOn: string;
  kaqEstimateCheckedOn: string;
  status: 'current' | 'announced' | 'beta' | 'official-date-conflict';
  domains: Domain[];
  examMinutes?: number;
  examQuestions?: number;
  officialFormatUrl?: string;
  availability?: {
    locale: 'ja' | 'en';
    lastExamOn?: string;
    registrationOn?: string;
    firstExamOn?: string;
    url: string;
  }[];
};

export const planGuides = guides as Record<string, Guide>;
export const planCourses = certifications.filter(({ id }) => Object.hasOwn(planGuides, id));

export type PlanContent = {
  certificationId: string;
  activities: Activity[];
  domains: { id: string; titleJa: string; weight: number; coverage: boolean }[];
  guide: Guide;
  hasAppliedLessons: boolean;
  mockMinutes: number;
};

const titleKey = (courseId: string) => `study/${courseId}/learn`;

export function buildPlanContents(
  courseId: string,
  locale: Locale,
  units: ReadonlyMap<string, StudyUnit>,
  labels: { review: string; mock: string },
): PlanContent {
  const course = planCourses.find(({ id }) => id === courseId)?.course;
  const guide = planGuides[courseId];
  const directory = qualificationLearningPath(locale, courseId);
  if (!course || !guide || !directory) throw new Error('Qualification has no published planning entry.');

  const domains = guide.domains.map(({ id, titleJa, weight, unitIds }) => ({
    id,
    titleJa,
    weight,
    coverage: unitIds.some(
      (unitId) =>
        units.has(unitId) && qualificationLearningRoute(locale, `${titleKey(courseId)}/${unitId}`),
    ),
  }));

  const activities: Activity[] = [];
  const seen = new Set<string>();
  const applied = appliedServiceLessons(locale);
  for (const domain of guide.domains) {
    for (const unitId of domain.unitIds) {
      const unit = units.get(unitId);
      const route = qualificationLearningRoute(locale, `${titleKey(courseId)}/${unitId}`);
      const title = route?.course.units[unitId]?.title;
      if (!unit || !title || seen.has(unitId)) continue;
      seen.add(unitId);
      const slides = qualificationSlides(unit, 'ja');
      const minutes = slides.reduce<number>(
        (sum, slide) =>
          sum +
          (slide.kind === 'reading'
            ? studyEstimateMinutes.lessonReading
            : studyEstimateMinutes.lessonCheckpoint),
        studyEstimateMinutes.lessonRecap,
      );
      activities.push({
        id: unitId,
        kind: 'lesson',
        title,
        href: qualificationSlideHref(locale, courseId, unitId),
        minutes,
      });
    }
    for (const lesson of applied) {
      if (seen.has(lesson.id) || !lesson.examDomains[courseId]?.includes(domain.id)) continue;
      seen.add(lesson.id);
      activities.push({
        id: lesson.id,
        kind: 'applied',
        title: lesson.title,
        href: `${lesson.href}slides/`,
        minutes: lesson.studyMinutes,
      });
    }
  }
  const studyCount = activities.filter(({ kind }) => kind === 'lesson').length;
  if (!studyCount) throw new Error('Qualification has no connected learning activities.');
  activities.push({
    id: 'review',
    kind: 'review',
    title: labels.review,
    href: directory,
    minutes: studyCount * studyEstimateMinutes.reviewPerUnit,
  });
  activities.push({
    id: 'mock',
    kind: 'mock',
    title: labels.mock,
    href: qualificationExamHref(locale, courseId),
    minutes: course.exam.minutes,
  });
  return {
    certificationId: courseId,
    guide,
    activities,
    domains,
    hasAppliedLessons: activities.some(({ kind }) => kind === 'applied'),
    mockMinutes: course.exam.minutes,
  };
}
