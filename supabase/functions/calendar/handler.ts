import {
  beginCalendarAuthorization,
  type CalendarPrincipal,
  type CalendarProvider,
  finishCalendarAuthorization,
} from './authorization.ts';
import { createCalendarAuthorizationStore } from './authorizationStore.ts';
import { readCanonicalActivities } from './canonicalDelivery.ts';
import { disconnectCalendar, getCalendarAccess, readActiveConnection } from './connection.ts';
import { deliverCalendarActivities } from './delivery.ts';
import type { CalendarDeliveryDependencies } from './deliveryTypes.ts';
import type { CalendarProviderAdapter, Fetcher } from './provider.ts';
import { type CalendarRequest, calendarRequest } from './request.ts';
import type { createCalendarVault } from './secrets.ts';
import { authorizeCalendarPrincipal, CalendarStorageError, calendarRpc } from './server.ts';

export type CalendarEnvironment = {
  allowedOrigin: string;
  apiUrl: string;
  publicKey: string;
  serviceRoleKey: string;
  providers: Partial<
    Record<CalendarProvider, CalendarProviderAdapter & Pick<CalendarDeliveryDependencies, 'lookupEvent'>>
  >;
  vault: Awaited<ReturnType<typeof createCalendarVault>>;
};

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

async function calendarAction(
  input: CalendarRequest,
  principal: CalendarPrincipal,
  env: CalendarEnvironment,
  rpc: ReturnType<typeof calendarRpc>,
  respond: (status: number, body: object) => Response,
) {
  if (input.action === 'availability') {
    const providers = await Promise.all(
      (['google', 'outlook'] as const).map(async (provider) => {
        if (!env.providers[provider]) return { provider, available: false, connected: false };
        const connection = await readActiveConnection(rpc, principal, provider);
        return {
          provider,
          available: true,
          connected: Boolean(connection),
          connection: connection && { connectionId: connection.id, revision: connection.revision },
        };
      }),
    );
    return respond(200, { providers });
  }

  const { provider } = input;
  const adapter = env.providers[provider];
  if (!adapter) return respond(503, { status: 'provider-unavailable' });
  if (input.action === 'start' || input.action === 'complete') {
    const dependencies = {
      provider,
      adapter,
      vault: env.vault,
      store: createCalendarAuthorizationStore(rpc),
    };
    if (input.action === 'start') {
      const url = await beginCalendarAuthorization(
        dependencies,
        principal,
        input.locale,
        input.forceConsent,
      );
      return respond(200, { status: 'authorization-ready', url });
    }
    return respond(200, await finishCalendarAuthorization(dependencies, principal, input));
  }

  if (input.action === 'disconnect')
    return respond(200, await disconnectCalendar(rpc, principal, provider, input));
  const getAccess = () => getCalendarAccess({ adapter, rpc, vault: env.vault }, principal, provider);
  if (input.action === 'deliver') {
    const activities = await readCanonicalActivities(rpc, principal, input);
    if (!activities) return respond(409, { status: 'stale-plan' });
    try {
      const results = await deliverCalendarActivities(
        { rpc, adapter, getAccess, lookupEvent: adapter.lookupEvent?.bind(adapter) },
        principal,
        {
          ...input,
          activities,
        },
      );
      return respond(200, { status: 'delivery-results', results });
    } catch (error) {
      if (error instanceof RangeError || error instanceof TypeError)
        return respond(422, { status: 'invalid-event-time' });
      throw error;
    }
  }
  const access = await getAccess();
  if (access.kind !== 'ok') return respond(200, { status: access.kind });
  const result = await adapter.listCalendars(access.accessToken);
  if (result.kind !== 'ok') return respond(200, { status: result.kind });
  return respond(200, {
    status: 'ready',
    connectionId: access.connection.id,
    revision: access.connection.revision,
    calendars: result.calendars,
  });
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
