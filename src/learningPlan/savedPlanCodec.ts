import { isPlainDate } from '../milestones/dates';
import { planGuides } from './planData';
import type { Activity, PlannedActivity } from './planSchedule';

export type SavedPlanItem = Pick<PlannedActivity, 'id' | 'kind' | 'date' | 'minutes'>;

export type PlanToSave = {
  certificationId: string;
  status: 'active' | 'cancelled';
  startOn: string;
  deadline: string | null;
  weeklyMinutes: number;
  freeWeekdays: number[];
  daysOff: string[];
  items: SavedPlanItem[];
};

export type SavedPlan = PlanToSave & { revision: number };

const stableId = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function object(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value))
    throw new Error('Invalid saved learning plan record.');
  return value as Record<string, unknown>;
}

function integer(value: unknown, from: number, to: number): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= from && value <= to;
}

function date(value: unknown): value is string {
  return typeof value === 'string' && isPlainDate(value);
}

function isKind(value: unknown): value is Activity['kind'] {
  return value === 'lesson' || value === 'applied' || value === 'review' || value === 'mock';
}

function readItem(value: unknown): SavedPlanItem {
  const { id, kind, date: plannedOn, minutes } = object(value);
  if (
    typeof id !== 'string' ||
    id.length > 96 ||
    !stableId.test(id) ||
    !isKind(kind) ||
    !date(plannedOn) ||
    !integer(minutes, 1, 1440)
  )
    throw new Error('Invalid saved learning plan activity.');
  return { id, kind, date: plannedOn, minutes };
}

export function readPlanToSave(value: unknown): PlanToSave {
  const row = object(value);
  const { certificationId, status, startOn, deadline, weeklyMinutes, freeWeekdays, daysOff } = row;
  if (
    typeof certificationId !== 'string' ||
    !Object.hasOwn(planGuides, certificationId) ||
    (status !== 'active' && status !== 'cancelled') ||
    !date(startOn) ||
    (deadline !== null && (!date(deadline) || deadline < startOn)) ||
    !integer(weeklyMinutes, 1, 10_080)
  )
    throw new Error('Invalid saved learning plan details.');
  if (
    !Array.isArray(freeWeekdays) ||
    freeWeekdays.length === 0 ||
    !freeWeekdays.every(
      (day, index) => integer(day, 0, 6) && (index === 0 || day > freeWeekdays[index - 1]),
    ) ||
    !Array.isArray(daysOff) ||
    daysOff.length > 366 ||
    !daysOff.every((day, index) => date(day) && (index === 0 || day > daysOff[index - 1]))
  )
    throw new Error('Invalid saved learning plan availability.');
  if (!Array.isArray(row.items) || row.items.length === 0 || row.items.length > 150)
    throw new Error('Invalid saved learning plan activities.');
  const items = row.items.map(readItem);
  if (
    new Set(items.map(({ id }) => id)).size !== items.length ||
    items.some((item) => item.date < startOn)
  )
    throw new Error('Invalid saved learning plan activity dates or identifiers.');
  return { certificationId, status, startOn, deadline, weeklyMinutes, freeWeekdays, daysOff, items };
}

export function readSavedPlan(value: unknown): SavedPlan {
  const plan = object(value);
  if (!integer(plan.revision, 0, Number.MAX_SAFE_INTEGER))
    throw new Error('Invalid learning plan revision.');
  return { ...readPlanToSave(plan), revision: plan.revision };
}

export function readSavedPlans(value: unknown): SavedPlan[] {
  if (!Array.isArray(value)) throw new Error('Invalid saved learning plans.');
  const plans = value.map(readSavedPlan);
  if (new Set(plans.map(({ certificationId }) => certificationId)).size !== plans.length)
    throw new Error('A saved learning plan appears more than once.');
  return plans;
}
