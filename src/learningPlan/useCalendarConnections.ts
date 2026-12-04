import { useEffect, useMemo, useRef, useState } from 'react';
import { useAccount } from '../auth/AuthContext';
import { rememberAuthorizationLocale } from '../calendarAuthorization/relayContract';
import type { Locale } from '../locales';
import {
  type CalendarChoices,
  type CalendarDestination,
  createConnectedCalendarClient,
} from './connectedCalendarClient';

type Client = ReturnType<typeof createConnectedCalendarClient>;
type Availability = Exclude<Awaited<ReturnType<Client['availability']>>, { status: string }>;

export type CalendarDestinationChoice = CalendarChoices & {
  provider: CalendarDestination;
  status: 'calendars';
};

type Choice =
  | CalendarDestinationChoice
  | { status: 'pending' | 'idle' }
  | {
      status: 'failed';
      provider?: CalendarDestination;
      reason: string;
    };

export function useCalendarConnections(accountId: string, enabled: boolean) {
  const { service } = useAccount();
  const client = useMemo(
    () =>
      enabled && service
        ? createConnectedCalendarClient(() => service.getAccessToken(accountId))
        : undefined,
    [accountId, enabled, service],
  );
  const [providers, setProviders] = useState<Availability>();
  const [choice, setChoice] = useState<Choice>({ status: 'idle' });
  const running = useRef<AbortController | undefined>(undefined);

  useEffect(() => {
    if (!client) return;
    const abort = new AbortController();
    setProviders(undefined);
    void client.availability(abort.signal).then(
      (result) => {
        if (abort.signal.aborted) return;
        if (Array.isArray(result)) setProviders(result);
        else setChoice({ status: 'failed', reason: result.status });
      },
      () => {
        if (!abort.signal.aborted) setChoice({ status: 'failed', reason: 'service-unavailable' });
      },
    );
    return () => {
      abort.abort();
      running.current?.abort();
    };
  }, [client]);

  function begin() {
    running.current?.abort();
    const abort = new AbortController();
    running.current = abort;
    setChoice({ status: 'pending' });
    return abort;
  }

  async function list(provider: CalendarDestination) {
    if (!client) return;
    const { signal } = begin();
    try {
      const result = await client.calendars(provider, signal);
      if (signal.aborted) return;
      setChoice(
        'status' in result
          ? { status: 'failed', provider, reason: result.status }
          : { ...result, provider, status: 'calendars' },
      );
    } catch {
      if (!signal.aborted) setChoice({ status: 'failed', provider, reason: 'service-unavailable' });
    }
  }

  async function connect(provider: CalendarDestination, locale: Locale, reconnect = false) {
    if (!client) return;
    const { signal } = begin();
    try {
      const result = await client.start(provider, locale, reconnect);
      if (signal.aborted) return;
      if ('url' in result && result.url) {
        rememberAuthorizationLocale(sessionStorage, locale);
        window.location.assign(result.url);
      } else setChoice({ status: 'failed', provider, reason: result.status ?? 'service-unavailable' });
    } catch {
      if (!signal.aborted) setChoice({ status: 'failed', provider, reason: 'service-unavailable' });
    }
  }

  async function updateLink(provider: CalendarDestination, action: 'disconnect' | 'forget') {
    const entry = providers?.find((entry) => entry.provider === provider);
    const connection =
      action === 'forget'
        ? entry?.retained
        : choice.status === 'calendars' && choice.provider === provider
          ? choice
          : entry?.connection;
    if (!client || !connection) return;
    const { signal } = begin();
    try {
      const result = await client.updateLink(action, provider, connection, signal);
      if (signal.aborted) return;
      const succeeded = result.status === 'disconnected' || result.status === 'forgotten';
      if (succeeded || result.status === 'stale-connection') {
        const latest = await client.availability(signal).catch(() => undefined);
        if (signal.aborted) return;
        if (Array.isArray(latest)) setProviders(latest);
        else if (succeeded) setProviders(undefined);
      }
      setChoice({ status: 'failed', provider, reason: result.status });
    } catch {
      if (!signal.aborted) setChoice({ status: 'failed', provider, reason: 'service-unavailable' });
    }
  }

  return { client, providers, choice, list, connect, updateLink };
}
