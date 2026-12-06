import {
  beginCalendarAuthorization,
  type CalendarPrincipal,
  type CalendarProvider,
  finishCalendarAuthorization,
} from './authorization.ts';
import { createCalendarAuthorizationStore } from './authorizationStore.ts';
import { readCanonicalActivities } from './canonicalDelivery.ts';
import { disconnectCalendar, getCalendarAccess } from './connection.ts';
import { deliverCalendarActivities } from './delivery.ts';
import type { CalendarConnectionSelection, CalendarDeliveryDependencies } from './deliveryTypes.ts';
import { calendarAvailability, forgetCalendarLink } from './link.ts';
import type { CalendarProviderAdapter } from './provider.ts';
import type { CalendarRequest } from './request.ts';
import type { createCalendarVault } from './secrets.ts';
import type { calendarRpc } from './server.ts';

export type CalendarEnvironment = {
  allowedOrigin: string;
  apiUrl: string;
  publicKey: string;
  serviceRoleKey: string;
  providers: Partial<
    Record<CalendarProvider, CalendarProviderAdapter & Pick<CalendarDeliveryDependencies, 'lookupEvent'>>
  >;
  reauthorization?: {
    userId: string;
    expiresAt: number;
    adapter: CalendarProviderAdapter & Pick<CalendarDeliveryDependencies, 'lookupEvent'>;
  };
  vault: Awaited<ReturnType<typeof createCalendarVault>>;
};

export async function calendarAction(
  input: CalendarRequest,
  principal: CalendarPrincipal,
  env: CalendarEnvironment,
  rpc: ReturnType<typeof calendarRpc>,
  respond: (status: number, body: object) => Response,
) {
  if (input.action === 'availability') {
    const providers = await calendarAvailability(rpc, principal, (provider) => {
      const reauthorization =
        provider === 'google' &&
        env.reauthorization?.userId === principal.owner &&
        env.reauthorization.expiresAt > Date.now();
      return {
        available: Boolean(env.providers[provider]) || reauthorization,
        ...(reauthorization ? { reauthorization: true } : {}),
      };
    });
    return respond(200, { providers });
  }

  const { provider } = input;
  if (input.action === 'disconnect')
    return respond(200, await disconnectCalendar(rpc, principal, provider, input));
  if (input.action === 'forget')
    return respond(200, await forgetCalendarLink(rpc, principal, provider, input));
  const reauthorization =
    provider === 'google' &&
    (input.action === 'start' ||
      input.action === 'complete' ||
      input.action === 'calendars' ||
      input.action === 'deliver') &&
    env.reauthorization?.userId === principal.owner &&
    env.reauthorization.expiresAt > Date.now()
      ? env.reauthorization.adapter
      : undefined;
  const adapter = env.providers[provider] ?? reauthorization;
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

  const getAccess = (expected?: CalendarConnectionSelection) =>
    getCalendarAccess({ adapter, rpc, vault: env.vault }, principal, provider, expected);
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
