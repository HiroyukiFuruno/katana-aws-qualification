import type { Locale } from '../locales';
import {
  type CalendarInterval,
  type CalendarPreviewInput,
  calendarDate,
  previewPlanCalendar,
} from './calendarPreview';
import type { PlannedActivity } from './planSchedule';

export {
  CalendarExportError,
  type CalendarExportFailure,
  type CalendarMode,
} from './calendarPreview';

type CalendarInput = CalendarPreviewInput & {
  accountId: string;
  certificationId: string;
  locale: Locale;
  generatedAt: Date;
};

const site = 'https://kaq.katana-projects.org';

function calendarInstant(value: Date) {
  const iso = value.toISOString();
  return `${calendarDate(iso.slice(0, 10))}T${iso.slice(11, 19).replaceAll(':', '')}Z`;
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

function calendarFields(interval: CalendarInterval) {
  return interval.kind === 'all-day'
    ? [
        `DTSTART;VALUE=DATE:${calendarDate(interval.start)}`,
        `DTEND;VALUE=DATE:${calendarDate(interval.end)}`,
      ]
    : [`DTSTART:${calendarInstant(interval.start)}`, `DTEND:${calendarInstant(interval.end)}`];
}

export async function exportPlanCalendar(input: CalendarInput): Promise<string> {
  const items = previewPlanCalendar(input);
  const created = calendarInstant(input.generatedAt);
  const events = await Promise.all(
    items.map(async ({ item, interval }) => [
      'BEGIN:VEVENT',
      `UID:${await eventUid(input.accountId, input.certificationId, item)}`,
      `DTSTAMP:${created}`,
      ...calendarFields(interval),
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
