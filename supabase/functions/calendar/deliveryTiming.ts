import type { CalendarDeliveryMode, CanonicalCalendarActivity } from './deliveryTypes.ts';
import type { CalendarEvent } from './provider.ts';

const date = /^\d{4}-\d{2}-\d{2}$/u;
const clock = /^([01]\d|2[0-3]):[0-5]\d$/u;
const zone = /^[A-Za-z_]+(?:\/[A-Za-z0-9_.+-]+)*$/u;

export function validIanaTimeZone(value: string) {
  if (!zone.test(value)) return false;
  try {
    return Boolean(new Intl.DateTimeFormat('en', { timeZone: value }).resolvedOptions().timeZone);
  } catch {
    return false;
  }
}

export function validCalendarDate(value: string) {
  if (!date.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export function validCalendarUrl(value: string) {
  if (!value.startsWith('/')) return false;
  try {
    return (
      new URL(value, 'https://kaq.katana-projects.org').origin === 'https://kaq.katana-projects.org'
    );
  } catch {
    return false;
  }
}

export function validCalendarTiming(mode: CalendarDeliveryMode) {
  return (
    (mode.kind === 'all-day' && (mode.timeZone === undefined || validIanaTimeZone(mode.timeZone))) ||
    (mode.kind === 'timed' && clock.test(mode.time) && zone.test(mode.timeZone))
  );
}

function parts(epoch: number, timeZone: string) {
  const output = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date(epoch));
  const values = Object.fromEntries(
    output.filter(({ type }) => type !== 'literal').map(({ type, value }) => [type, Number(value)]),
  ) as Record<string, number>;
  if (
    ['year', 'month', 'day', 'hour', 'minute', 'second'].some(
      (key) => !Number.isSafeInteger(values[key]),
    )
  )
    throw new TypeError('Invalid calendar time zone.');
  return values;
}

function same(first: Record<string, number>, second: Record<string, number>) {
  return ['year', 'month', 'day', 'hour', 'minute', 'second'].every((key) => first[key] === second[key]);
}

function instantAt(value: string, clockTime: string, timeZone: string) {
  const [year, month, day] = value.split('-').map(Number);
  const [hour, minute] = clockTime.split(':').map(Number);
  const target = { year, month, day, hour, minute, second: 0 };
  const requested = Date.UTC(year, month - 1, day, hour, minute);
  let result = requested;
  for (let index = 0; index < 3; index += 1) {
    const current = parts(result, timeZone);
    result +=
      requested -
      Date.UTC(
        current.year,
        current.month - 1,
        current.day,
        current.hour,
        current.minute,
        current.second,
      );
  }
  if (!same(parts(result, timeZone), target))
    throw new TypeError('Calendar time is not valid in this time zone.');
  if (
    [-7_200_000, -3_600_000, -1_800_000, 1_800_000, 3_600_000, 7_200_000].some((offset) =>
      same(parts(result + offset, timeZone), target),
    )
  )
    throw new TypeError('Calendar time is ambiguous in this time zone.');
  return result;
}

function utcTime(epoch: number) {
  return new Date(epoch).toISOString().replace('.000Z', 'Z');
}

export function calendarTimings(
  items: readonly CanonicalCalendarActivity[],
  mode: CalendarDeliveryMode,
) {
  const timings = new Map<string, Pick<CalendarEvent, 'start' | 'end' | 'timeZone'>>();
  if (mode.kind === 'all-day') {
    for (const item of items) {
      const next = new Date(`${item.date}T00:00:00Z`);
      next.setUTCDate(next.getUTCDate() + 1);
      timings.set(item.id, {
        start: { date: item.date },
        end: { date: next.toISOString().slice(0, 10) },
        ...(mode.timeZone ? { timeZone: mode.timeZone } : {}),
      });
    }
    return timings;
  }
  let previousDate = '';
  let previousEnd = Number.NEGATIVE_INFINITY;
  for (const item of items) {
    if (item.date < previousDate) throw new TypeError('Calendar activities are not in plan order.');
    const start =
      previousDate === item.date ? previousEnd : instantAt(item.date, mode.time, mode.timeZone);
    if (start < previousEnd) throw new TypeError('Calendar activities overlap.');
    const end = start + item.minutes * 60_000;
    timings.set(item.id, {
      start: { dateTime: utcTime(start), timeZone: mode.timeZone },
      end: { dateTime: utcTime(end), timeZone: mode.timeZone },
      timeZone: mode.timeZone,
    });
    previousDate = item.date;
    previousEnd = end;
  }
  return timings;
}
