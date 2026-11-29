import { json, providerFailure, type RequestResult, record } from './google-support.ts';
import type { CalendarListResult } from './provider.ts';

const calendarEndpoint = 'https://www.googleapis.com/calendar/v3';
type Request = (input: RequestInfo | URL, init: RequestInit) => Promise<RequestResult>;

export async function listGoogleOwnerCalendars(
  accessToken: string,
  request: Request,
  pageToken?: string,
): Promise<CalendarListResult> {
  const query = new URLSearchParams({ minAccessRole: 'owner' });
  if (pageToken) query.set('pageToken', pageToken);
  const result = await request(`${calendarEndpoint}/users/me/calendarList?${query}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if ('failure' in result) return result.failure;
  if (!result.response.ok) return providerFailure(result.response);
  const body = await json(result.response);
  if (!record(body) || !Array.isArray(body.items)) return { kind: 'upstream' };
  const calendars = body.items.flatMap((item) =>
    record(item) && item.accessRole === 'owner' && typeof item.id === 'string'
      ? [{ id: item.id, name: typeof item.summary === 'string' ? item.summary : item.id }]
      : [],
  );
  const nextToken = typeof body.nextPageToken === 'string' ? body.nextPageToken : undefined;
  if (!nextToken) return { kind: 'ok', calendars };
  const next = await listGoogleOwnerCalendars(accessToken, request, nextToken);
  return next.kind === 'ok' ? { kind: 'ok', calendars: [...calendars, ...next.calendars] } : next;
}
