import { authConfiguration } from '../auth/config';
import type { Locale } from '../locales';
import {
  type CalendarChoices,
  type CalendarConfirmation,
  type CalendarConnectionRevision,
  type CalendarDeliveryOutcome,
  type CalendarDestination,
  type CalendarStatus,
  connectionRevision,
  type DestinationAvailability,
  readDeliveryOutcomes,
  record,
} from './connectedCalendarResponse';

export type {
  CalendarChoices,
  CalendarConfirmation,
  CalendarDeliveryOutcome,
  CalendarDestination,
} from './connectedCalendarResponse';

const providerOrigins = {
  google: 'https://accounts.google.com',
  outlook: 'https://login.microsoftonline.com',
} satisfies Record<CalendarDestination, string>;

export function createConnectedCalendarClient(getToken: () => Promise<string>) {
  const config = authConfiguration({
    url: import.meta.env.VITE_SUPABASE_URL,
    key: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
  });
  if (!config) throw new Error('Calendar authentication is unavailable.');
  const { key, url: origin } = config;
  const endpoint = new URL('/functions/v1/calendar', origin);
  async function send(input: Record<string, unknown>, signal?: AbortSignal) {
    const response = await fetch(endpoint, {
      method: 'POST',
      credentials: 'omit',
      cache: 'no-store',
      headers: {
        apikey: key,
        Authorization: `Bearer ${await getToken()}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(input),
      signal,
    });
    const body = record(await response.json().catch(() => undefined));
    if (!body && !response.ok) return { status: 'service-unavailable' };
    if (!body) throw new Error('Invalid calendar response.');
    return body;
  }

  const status = (result: Record<string, unknown>) =>
    typeof result.status === 'string' ? result.status : 'service-unavailable';

  return {
    async availability(signal?: AbortSignal): Promise<DestinationAvailability[] | CalendarStatus> {
      const response = await send({ action: 'availability' }, signal);
      if (!Array.isArray(response.providers)) return { status: status(response) };
      return response.providers.map((entry: unknown) => {
        const fields = record(entry);
        if (
          !fields ||
          (fields.provider !== 'google' && fields.provider !== 'outlook') ||
          typeof fields.available !== 'boolean' ||
          typeof fields.connected !== 'boolean' ||
          (fields.reauthorization !== undefined && typeof fields.reauthorization !== 'boolean')
        )
          throw new Error('Invalid provider availability.');
        const connection = connectionRevision(fields.connection);
        const retained = connectionRevision(fields.retained);
        if (fields.connected !== Boolean(connection) || (retained && connection))
          throw new Error('Invalid provider connection metadata.');
        return {
          provider: fields.provider,
          available: fields.available,
          ...(fields.reauthorization ? { reauthorization: true } : {}),
          connected: fields.connected,
          connection,
          retained,
        };
      });
    },
    async start(provider: CalendarDestination, locale: Locale, forceConsent: boolean) {
      const response = await send({ action: 'start', provider, locale, forceConsent });
      if (response.status !== 'authorization-ready' || typeof response.url !== 'string')
        return { status: status(response) };
      const url = new URL(response.url);
      if (url.origin !== providerOrigins[provider] || url.username || url.password || url.hash)
        throw new Error('Invalid calendar authorization destination.');
      return { url: url.href };
    },
    async calendars(
      provider: CalendarDestination,
      signal?: AbortSignal,
    ): Promise<CalendarChoices | CalendarStatus> {
      const response = await send({ action: 'calendars', provider }, signal);
      if (response.status !== 'ready') return { status: status(response) };
      const { connectionId, revision, calendars } = response;
      if (
        typeof connectionId !== 'string' ||
        typeof revision !== 'number' ||
        !Number.isSafeInteger(revision) ||
        revision < 0 ||
        !Array.isArray(calendars)
      )
        throw new Error('Invalid calendar choices.');
      return {
        connectionId,
        revision,
        calendars: calendars.map((entry: unknown) => {
          const fields = record(entry);
          if (!fields || typeof fields.id !== 'string' || typeof fields.name !== 'string')
            throw new Error('Invalid calendar choice.');
          return { id: fields.id, name: fields.name };
        }),
      };
    },
    async deliver(
      request: CalendarConfirmation & { locale: Locale; activityIds: string[] },
    ): Promise<CalendarDeliveryOutcome[] | CalendarStatus> {
      const response = await send({ action: 'deliver', ...request });
      if (response.status !== 'delivery-results' || !Array.isArray(response.results))
        return { status: status(response) };
      return readDeliveryOutcomes(response.results, request.activityIds);
    },
    async updateLink(
      action: 'disconnect' | 'forget',
      provider: CalendarDestination,
      { connectionId, revision }: CalendarConnectionRevision,
      signal: AbortSignal,
    ) {
      const response = await send({ action, provider, connectionId, revision }, signal);
      return { status: status(response) };
    },
  };
}
