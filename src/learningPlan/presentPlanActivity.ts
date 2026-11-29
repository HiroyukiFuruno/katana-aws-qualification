import { appliedServiceLesson } from '../applied/serviceLessons/routes.ts';
import type { Locale } from '../locales.ts';
import {
  qualificationExamHref,
  qualificationLearningPath,
  qualificationLearningRoute,
  qualificationSlideHref,
} from '../qualificationLearning/routes.ts';
import type { PlannedActivity } from './planSchedule.ts';

export type PlanActivityLabels = { review: string; mock: string; unavailable: string };
type PlanActivityIdentity = Pick<PlannedActivity, 'id' | 'kind' | 'date' | 'minutes'>;

export function presentSavedPlanItem(
  locale: Locale,
  certificationId: string,
  item: PlanActivityIdentity,
  labels: PlanActivityLabels,
): PlannedActivity {
  const unavailable = { ...item, title: labels.unavailable, href: '' };
  switch (item.kind) {
    case 'lesson': {
      const route = qualificationLearningRoute(locale, `study/${certificationId}/learn/${item.id}`);
      const title = route?.course.units[item.id]?.title;
      return title
        ? { ...item, title, href: qualificationSlideHref(locale, certificationId, item.id) }
        : unavailable;
    }
    case 'applied': {
      const lesson = appliedServiceLesson(locale, `study/applied/services/${item.id}/slides`);
      return lesson?.examDomains[certificationId]?.length
        ? { ...item, title: lesson.title, href: `${lesson.href}slides/` }
        : unavailable;
    }
    case 'mock':
      return item.id === 'mock'
        ? { ...item, title: labels.mock, href: qualificationExamHref(locale, certificationId) }
        : unavailable;
    case 'review': {
      const directory = qualificationLearningPath(locale, certificationId);
      return item.id === 'review' && directory
        ? { ...item, title: labels.review, href: directory }
        : unavailable;
    }
  }
}
