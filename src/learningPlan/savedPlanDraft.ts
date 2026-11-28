import type { Schedule } from './planSchedule';
import type { StudyPlanDraft } from './StudyPlanForm';
import type { PlanToSave, SavedPlan } from './savedPlanCodec';

export function planFromDraft(
  draft: StudyPlanDraft,
  schedule: Extract<Schedule, { status: 'scheduled' }>,
): PlanToSave {
  return {
    certificationId: draft.certificationId,
    status: 'active',
    startOn: draft.startOn,
    deadline: draft.options.deadline || null,
    weeklyMinutes: Number(draft.options.hours) * 60,
    freeWeekdays: draft.options.freeWeekdays.toSorted((a, b) => a - b),
    daysOff: draft.options.daysOff.toSorted(),
    items: schedule.weeks.flatMap(({ activities }) =>
      activities.map(({ id, kind, date, minutes }) => ({
        id,
        kind,
        date,
        minutes,
      })),
    ),
  };
}

export function draftFromPlan(plan: SavedPlan): StudyPlanDraft {
  return {
    certificationId: plan.certificationId,
    startOn: plan.startOn,
    options: {
      deadline: plan.deadline ?? '',
      hours: String(plan.weeklyMinutes / 60),
      freeWeekdays: plan.freeWeekdays,
      daysOff: plan.daysOff,
    },
  };
}
