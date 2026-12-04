import { validIanaTimeZone } from './deliveryTiming.ts';
import type { MicrosoftEvent } from './microsoftTypes.ts';

export class MicrosoftEventInputError extends Error {}

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/iu;
const plainDate = /^\d{4}-\d{2}-\d{2}$/u;
const localDateTime = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/u;

function date(value: string) {
  if (!plainDate.test(value) || Number.isNaN(Date.parse(`${value}T00:00:00Z`)))
    throw new MicrosoftEventInputError('all-day event date must be an ISO date');
  return value;
}

function nextDate(value: string) {
  const result = new Date(`${date(value)}T00:00:00Z`);
  result.setUTCDate(result.getUTCDate() + 1);
  return result.toISOString().slice(0, 10);
}

function local(value: string) {
  if (!localDateTime.test(value) || Number.isNaN(Date.parse(`${value}Z`)))
    throw new MicrosoftEventInputError('timed event values must be local ISO seconds');
  return value;
}

export function microsoftEventBody(event: MicrosoftEvent) {
  if (!uuid.test(event.transactionId))
    throw new MicrosoftEventInputError('transactionId must be a UUID');
  if (!event.subject.trim() || !event.timeZone.trim())
    throw new MicrosoftEventInputError('subject and timeZone are required');
  if (event.timing.kind === 'all-day' && !validIanaTimeZone(event.timeZone))
    throw new MicrosoftEventInputError('all-day event timeZone must be an IANA time zone');
  const start =
    event.timing.kind === 'all-day' ? `${date(event.timing.date)}T00:00:00` : local(event.timing.start);
  const end =
    event.timing.kind === 'all-day'
      ? `${nextDate(event.timing.date)}T00:00:00`
      : local(event.timing.end);
  if (event.timing.kind === 'timed' && start >= end)
    throw new MicrosoftEventInputError('event end must be after start');
  return {
    subject: event.subject,
    ...(event.lessonUrl ? { body: { contentType: 'text', content: event.lessonUrl } } : {}),
    isAllDay: event.timing.kind === 'all-day',
    start: { dateTime: start, timeZone: event.timeZone },
    end: { dateTime: end, timeZone: event.timeZone },
    transactionId: event.transactionId,
  };
}
