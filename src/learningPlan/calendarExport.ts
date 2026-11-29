import { Temporal } from 'temporal-polyfill';
import type { Locale } from '../locales';
import { isPlainDate } from '../milestones/dates';
import type { PlannedActivity } from './planSchedule';

export type CalendarMode = { kind: 'all-day' } | { kind: 'timed'; time: string; timeZone: string };

type CalendarInput = {
  accountId: string;
  certificationId: string;
  items: readonly PlannedActivity[];
  selected: ReadonlySet<string>;
  locale: Locale;
  mode: CalendarMode;
  generatedAt: Date;
};

export type CalendarExportFailure = 'selection' | 'date' | 'time' | 'overlap';

export class CalendarExportError extends Error {
  constructor(readonly cause: CalendarExportFailure) {
    super(`Invalid calendar export: ${cause}`);
  }
}

const site = 'https://kaq.katana-projects.org';

function calendarDate(value: string) {
  if (!isPlainDate(value)) throw new CalendarExportError('date');
  return value.replaceAll('-', '');
}

function calendarInstant(value: Date) {
  const iso = value.toISOString();
  return `${calendarDate(iso.slice(0, 10))}T${iso.slice(11, 19).replaceAll(':', '')}Z`;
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

function calendarTimes(items: readonly PlannedActivity[], mode: CalendarMode) {
  let previousDate = '';
  let previousEnd = Number.NEGATIVE_INFINITY;
  return items.map(({ date, minutes }) => {
    const day = calendarDate(date);
    if (mode.kind === 'all-day') {
      const tomorrow = Temporal.PlainDate.from(date).add({ days: 1 }).toString();
      return [`DTSTART;VALUE=DATE:${day}`, `DTEND;VALUE=DATE:${calendarDate(tomorrow)}`];
    }
    if (!Number.isInteger(minutes) || minutes < 1 || minutes > 1440)
      throw new CalendarExportError('time');
    const start = previousDate === date ? previousEnd : localStart(date, mode.time, mode.timeZone);
    if (start < previousEnd) throw new CalendarExportError('overlap');
    previousDate = date;
    previousEnd = start + minutes * 60_000;
    return [
      `DTSTART:${calendarInstant(new Date(start))}`,
      `DTEND:${calendarInstant(new Date(previousEnd))}`,
    ];
  });
}

const encoder = new TextEncoder();

function escapeText(value: string) {
  return value
    .replaceAll('\\', '\\\\')
    .replace(/\r\n|[\r\n]/gu, '\\n')
    .replace(/[;,]/gu, '\\$&')
    .replace(/\p{Cc}/gu, (character) => (character === '\t' ? character : ' '));
}

function foldLine(line: string) {
  const parts = [''];
  let bytes = 0;
  for (const character of line) {
    const size = encoder.encode(character).byteLength;
    if (bytes + size > 75) {
      parts.push(' ');
      bytes = 1;
    }
    parts[parts.length - 1] += character;
    bytes += size;
  }
  return parts.join('\r\n');
}

async function eventUid(accountId: string, certificationId: string, item: PlannedActivity) {
  const identity = JSON.stringify(['kaq-calendar-v1', accountId, certificationId, item.kind, item.id]);
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', encoder.encode(identity)));
  const id = Array.from(hash, (byte) => byte.toString(16).padStart(2, '0')).join('');
  return `${id}@kaq.katana-projects.org`;
}

function lessonLink(href: string) {
  if (!href.startsWith('/')) return [];
  const url = new URL(href, site);
  return url.origin === site ? [`URL:${url.href}`, `DESCRIPTION:${escapeText(url.href)}`] : [];
}

export async function exportPlanCalendar(input: CalendarInput): Promise<string> {
  const items = input.items
    .filter(({ id }) => input.selected.has(id))
    .toSorted((first, second) => first.date.localeCompare(second.date));
  if (
    items.length === 0 ||
    items.length !== input.selected.size ||
    new Set(items.map(({ id }) => id)).size !== items.length
  )
    throw new CalendarExportError('selection');
  const times = calendarTimes(items, input.mode);
  const created = calendarInstant(input.generatedAt);
  const events = await Promise.all(
    items.map(async (item, index) => [
      'BEGIN:VEVENT',
      `UID:${await eventUid(input.accountId, input.certificationId, item)}`,
      `DTSTAMP:${created}`,
      ...times[index],
      `SUMMARY;LANGUAGE=${input.locale}:${escapeText(item.title)}`,
      ...lessonLink(item.href),
      'END:VEVENT',
    ]),
  );
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//KatanA AWS Qualification//Study Plan//EN',
    'CALSCALE:GREGORIAN',
    ...events.flat(),
    'END:VCALENDAR',
    '',
  ]
    .map(foldLine)
    .join('\r\n');
}
