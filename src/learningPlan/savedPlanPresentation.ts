import { appliedServiceLesson } from '../applied/serviceLessons/routes';
import type { Locale } from '../locales';
import {
  qualificationExamHref,
  qualificationLearningPath,
  qualificationLearningRoute,
  qualificationSlideHref,
} from '../qualificationLearning/routes';
import type { PlannedActivity, PlannedWeek, Schedule } from './planSchedule';
import type { SavedPlan, SavedPlanItem } from './savedPlanCodec';

type Labels = { review: string; mock: string; unavailable: string };

export function presentSavedPlanItem(
  locale: Locale,
  certificationId: string,
  item: SavedPlanItem,
  labels: Labels,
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

export function presentSavedSchedule(plan: SavedPlan, locale: Locale, labels: Labels): Schedule {
  const items = plan.items.map((item) =>
    presentSavedPlanItem(locale, plan.certificationId, item, labels),
  );
  const sorted = items.toSorted((left, right) => left.date.localeCompare(right.date));
  const finishOn = sorted.at(-1)?.date;
  if (!finishOn) return { status: 'no-activities' };
  const weeks = new Map<string, PlannedWeek>();
  for (const activity of sorted) {
    const monday = new Date(`${activity.date}T00:00:00Z`);
    monday.setUTCDate(monday.getUTCDate() - ((monday.getUTCDay() + 6) % 7));
    const from = monday.toISOString().slice(0, 10);
    const week = weeks.get(from);
    if (week) {
      week.activities.push(activity);
      week.minutes += activity.minutes;
    } else {
      weeks.set(from, { from, activities: [activity], minutes: activity.minutes });
    }
  }
  return {
    status: 'scheduled',
    weeks: [...weeks.values()],
    daysUsed: new Set(items.map(({ date }) => date)).size,
    finishOn,
    withinDeadline: plan.deadline === null || finishOn <= plan.deadline,
    totalMinutes: items.reduce((sum, item) => sum + item.minutes, 0),
  };
}
