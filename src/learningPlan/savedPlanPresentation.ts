import type { Locale } from '../locales';
import type { PlannedWeek, Schedule } from './planSchedule';
import { type PlanActivityLabels, presentSavedPlanItem } from './presentPlanActivity';
import type { SavedPlan } from './savedPlanCodec';

export function presentSavedSchedule(
  plan: SavedPlan,
  locale: Locale,
  labels: PlanActivityLabels,
): Schedule {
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
