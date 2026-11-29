import type { CalendarEvent, ProviderFailure } from './provider.ts';

export type Json = Record<string, unknown>;
export type RequestResult = { response: Response } | { failure: ProviderFailure };

export function record(value: unknown): value is Json {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function providerFailure(response: Response): ProviderFailure {
  if (response.status === 401) return { kind: 'unauthorized' };
  if (response.status === 403) return { kind: 'forbidden' };
  if (response.status === 404) return { kind: 'not-found' };
  if (response.status === 429) {
    const seconds = Number(response.headers.get('Retry-After'));
    return Number.isSafeInteger(seconds) && seconds >= 0
      ? { kind: 'throttled', retryAfterSeconds: seconds }
      : { kind: 'throttled' };
  }
  return { kind: 'upstream' };
}

export async function json(response: Response): Promise<unknown> {
  return response.json().catch(() => null);
}

function plainDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/u.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function timed(value: { dateTime: string; timeZone: string }) {
  const match = /^(\d{4}-\d{2}-\d{2})T([01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?(?:Z|[+-]\d{2}:\d{2})?$/u.exec(
    value.dateTime,
  );
  return Boolean(
    match &&
      plainDate(match[1]) &&
      value.timeZone &&
      /^[A-Za-z_]+(?:\/[A-Za-z0-9_.+-]+)*$/u.test(value.timeZone),
  );
}

export function validEvent(event: CalendarEvent) {
  if (!/^[a-v0-9]{5,1024}$/u.test(event.eventId)) return false;
  if (!event.calendarId || !event.sourceKey || !event.summary) return false;
  try {
    if (new URL(event.url).protocol !== 'https:') return false;
  } catch {
    return false;
  }
  const validTime = (value: CalendarEvent['start']) =>
    'date' in value ? plainDate(value.date) : timed(value);
  return validTime(event.start) && validTime(event.end) && 'date' in event.start === 'date' in event.end;
}

export function googleSourceMatches(body: unknown, event: CalendarEvent) {
  return (
    record(body) &&
    body.id === event.eventId &&
    record(body.extendedProperties) &&
    record(body.extendedProperties.private) &&
    body.extendedProperties.private.kaqSourceKey === event.sourceKey
  );
}

export async function googleRequest(
  fetcher: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>,
  timeoutMs: number,
  input: RequestInfo | URL,
  init: RequestInit,
): Promise<RequestResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return { response: await fetcher(input, { ...init, signal: controller.signal }) };
  } catch {
    return { failure: { kind: controller.signal.aborted ? 'timeout' : 'network' } };
  } finally {
    clearTimeout(timer);
  }
}
