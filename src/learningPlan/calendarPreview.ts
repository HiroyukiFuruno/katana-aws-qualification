import { Temporal } from 'temporal-polyfill';
import { isPlainDate } from '../milestones/dates';
import type { PlannedActivity } from './planSchedule';

export type CalendarMode = { kind: 'all-day' } | { kind: 'timed'; time: string; timeZone: string };

export type CalendarInterval =
  | { kind: 'all-day'; start: string; end: string }
  | { kind: 'timed'; start: Date; end: Date };

export type CalendarPreviewInput = {
  items: readonly PlannedActivity[];
  selected: ReadonlySet<string>;
  mode: CalendarMode;
};

export type CalendarExportFailure = 'selection' | 'date' | 'time' | 'overlap';

export class CalendarExportError extends Error {
  constructor(readonly cause: CalendarExportFailure) {
    super(`Invalid calendar export: ${cause}`);
  }
}

export function calendarDate(value: string) {
  if (!isPlainDate(value)) throw new CalendarExportError('date');
  return value.replaceAll('-', '');
}

function localStart(date: string, time: string, timeZone: string) {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/u.test(time) || !timeZone || /^[+-]/u.test(timeZone))
    throw new CalendarExportError('time');
  try {
    return Temporal.PlainDateTime.from(`${date}T${time}`).toZonedDateTime(timeZone, {
      disambiguation: 'reject',
    }).epochMilliseconds;
  } catch (error) {
    if (error instanceof RangeError) throw new CalendarExportError('time');
    throw error;
  }
}

function calendarIntervals(items: readonly PlannedActivity[], mode: CalendarMode): CalendarInterval[] {
  let previousDate = '';
  let previousEnd = Number.NEGATIVE_INFINITY;
  return items.map(({ date, minutes }) => {
    calendarDate(date);
    if (mode.kind === 'all-day') {
      const tomorrow = Temporal.PlainDate.from(date).add({ days: 1 }).toString();
      calendarDate(tomorrow);
      return { kind: 'all-day', start: date, end: tomorrow };
    }
    if (!Number.isInteger(minutes) || minutes < 1 || minutes > 1440)
      throw new CalendarExportError('time');
    const start = previousDate === date ? previousEnd : localStart(date, mode.time, mode.timeZone);
    if (start < previousEnd) throw new CalendarExportError('overlap');
    previousDate = date;
    previousEnd = start + minutes * 60_000;
    return { kind: 'timed', start: new Date(start), end: new Date(previousEnd) };
  });
}

export function previewPlanCalendar(input: CalendarPreviewInput) {
  const items = input.items
    .filter(({ id }) => input.selected.has(id))
    .toSorted((first, second) => first.date.localeCompare(second.date));
  if (
    items.length === 0 ||
    items.length !== input.selected.size ||
    new Set(items.map(({ id }) => id)).size !== items.length
  )
    throw new CalendarExportError('selection');
  const times = calendarIntervals(items, input.mode);
  return items.map((item, index) => ({ item, interval: times[index] }));
}
