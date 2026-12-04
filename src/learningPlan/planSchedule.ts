import { isPlainDate } from '../milestones/dates.ts';

export const defaultWeeklyMinutes = 240;

export type Activity = {
  id: string;
  kind: 'lesson' | 'applied' | 'review' | 'mock';
  title: string;
  href: string;
  minutes: number;
};

export type ScheduleInput = {
  startOn: string;
  weeklyMinutes?: number;
  deadline?: string;
  freeWeekdays?: readonly number[];
  daysOff?: readonly string[];
};

export type PlannedActivity = Activity & { date: string };
export type PlannedWeek = { from: string; activities: PlannedActivity[]; minutes: number };

export type Schedule =
  | {
      status: 'scheduled';
      weeks: PlannedWeek[];
      daysUsed: number;
      finishOn: string;
      withinDeadline: boolean;
      totalMinutes: number;
    }
  | { status: 'invalid-date' | 'invalid-pace' | 'no-study-days' | 'no-activities' }
  | { status: 'long-session'; requiredMinutes: number; activityId: string };

const dayMillis = 86_400_000;

function dayOrdinal(value: string) {
  return Date.parse(`${value}T00:00:00Z`) / dayMillis;
}

function dateAt(day: number) {
  return new Date(day * dayMillis).toISOString().slice(0, 10);
}

function weekday(day: number) {
  return new Date(day * dayMillis).getUTCDay();
}

function mondayOf(day: number) {
  return day - ((weekday(day) + 6) % 7);
}

export function planSchedule(activities: readonly Activity[], input: ScheduleInput): Schedule {
  if (
    !isPlainDate(input.startOn) ||
    (input.deadline !== undefined && (!isPlainDate(input.deadline) || input.deadline < input.startOn)) ||
    input.daysOff?.some((date) => !isPlainDate(date))
  ) {
    return { status: 'invalid-date' };
  }
  const weeklyMinutes = input.weeklyMinutes ?? defaultWeeklyMinutes;
  if (!Number.isSafeInteger(weeklyMinutes) || weeklyMinutes <= 0) return { status: 'invalid-pace' };
  const days = new Set(input.freeWeekdays ?? [0, 1, 2, 3, 4, 5, 6]);
  if (!days.size || [...days].some((day) => !Number.isInteger(day) || day < 0 || day > 6))
    return { status: 'no-study-days' };
  if (!activities.length) return { status: 'no-activities' };
  const overBudget = activities.find(({ minutes }) => minutes > weeklyMinutes);
  if (overBudget) {
    return {
      status: 'long-session',
      requiredMinutes: overBudget.minutes,
      activityId: overBudget.id,
    };
  }

  const holidays = new Set(input.daysOff);
  const weeks = new Map<number, PlannedWeek>();
  let day = dayOrdinal(input.startOn);
  for (const activity of activities) {
    if (!Number.isSafeInteger(activity.minutes) || activity.minutes <= 0) {
      throw new Error(`Invalid estimate for ${activity.id}`);
    }
    for (;;) {
      const date = dateAt(day);
      if (!isPlainDate(date)) return { status: 'invalid-date' };
      const monday = mondayOf(day);
      const week = weeks.get(monday);
      if (!days.has(weekday(day)) || holidays.has(date)) {
        day += 1;
      } else if (week && week.minutes + activity.minutes > weeklyMinutes) {
        day = monday + 7;
      } else {
        const planned = { ...activity, date };
        if (week) {
          week.activities.push(planned);
          week.minutes += activity.minutes;
        } else {
          weeks.set(monday, { from: dateAt(monday), activities: [planned], minutes: activity.minutes });
        }
        day += 1;
        break;
      }
    }
  }
  const finishOn = dateAt(day - 1);
  return {
    status: 'scheduled',
    weeks: [...weeks.values()],
    daysUsed: activities.length,
    finishOn,
    withinDeadline: !input.deadline || finishOn <= input.deadline,
    totalMinutes: activities.reduce((sum, item) => sum + item.minutes, 0),
  };
}
