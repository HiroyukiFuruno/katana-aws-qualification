import { type CalendarEnvironment, calendarAction } from './actions.ts';
import type { Fetcher } from './provider.ts';
import { calendarRequest } from './request.ts';
import { authorizeCalendarPrincipal, CalendarStorageError, calendarRpc } from './server.ts';

export type { CalendarEnvironment } from './actions.ts';

function calendarResponse(origin: string, status: number, body?: object) {
  const headers = new Headers({
    'Access-Control-Allow-Headers': 'authorization, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Origin': origin,
    'Cache-Control': 'no-store',
    Vary: 'Origin',
  });
  if (!body) return new Response(null, { status, headers });
  headers.set('Content-Type', 'application/json; charset=utf-8');
  return new Response(JSON.stringify(body), { status, headers });
}

export async function handleCalendar(
  request: Request,
  env: CalendarEnvironment,
  fetcher: Fetcher = fetch,
): Promise<Response> {
  const origin = request.headers.get('origin');
  if (origin !== env.allowedOrigin) return new Response(null, { status: 403 });
  if (request.method === 'OPTIONS') return calendarResponse(origin, 204);
  const respond = (status: number, body: object) => calendarResponse(origin, status, body);
  if (request.method !== 'POST') return respond(405, { status: 'method-not-allowed' });
  const input = await calendarRequest(request);
  if (!input) return respond(400, { status: 'invalid-request' });

  try {
    const principal = await authorizeCalendarPrincipal(request, env, fetcher);
    if (!principal) return respond(401, { status: 'unauthorized' });
    return await calendarAction(input, principal, env, calendarRpc(env, fetcher), respond);
  } catch (error) {
    if (error instanceof CalendarStorageError) {
      if (error.code === '23505') return respond(409, { status: 'authorization-in-progress' });
      if (error.code === '42501') return respond(401, { status: 'unauthorized' });
      if (error.code === 'PT412') return respond(409, { status: 'stale-connection' });
    }
    return respond(502, { status: 'service-unavailable' });
  }
}
