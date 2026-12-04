import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useAccount } from '../auth/AuthContext';
import { rememberAuthorizationLocale } from '../calendarAuthorization/relayContract';
import type { Locale } from '../locales';
import { sessionStorageOrUndefined } from './calendarAuthorizationStorage';
import {
  type CalendarChoices,
  type CalendarDestination,
  createConnectedCalendarClient,
} from './connectedCalendarClient';
import type { DestinationAvailability } from './connectedCalendarResponse';

type Availability = DestinationAvailability[];
export type CalendarDestinationChoice = CalendarChoices & {
  provider: CalendarDestination;
  status: 'calendars';
};
type Choice =
  | CalendarDestinationChoice
  | { status: 'pending' | 'idle' }
  | { status: 'failed'; provider?: CalendarDestination; reason: string };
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
  const loadAvailability = useCallback(
    async (signal: AbortSignal, clearProviders: boolean) => {
      if (!client) return;
      if (clearProviders) setProviders(undefined);
      setChoice({ status: 'pending' });
      try {
        const result = await client.availability(signal);
        if (signal.aborted) return;
        if (Array.isArray(result)) {
          setProviders(result);
          setChoice({ status: 'idle' });
        } else setChoice({ status: 'failed', reason: result.status });
      } catch {
        if (!signal.aborted) setChoice({ status: 'failed', reason: 'service-unavailable' });
      }
    },
    [client],
  );
  useEffect(() => {
    if (!client) return;
    const abort = new AbortController();
    void loadAvailability(abort.signal, true);
    return () => {
      abort.abort();
      running.current?.abort();
    };
  }, [client, loadAvailability]);
  const retryAvailability = useCallback(() => {
    if (!client) return;
    running.current?.abort();
    const abort = new AbortController();
    running.current = abort;
    void loadAvailability(abort.signal, false);
  }, [client, loadAvailability]);
  function begin() {
    running.current?.abort();
    const abort = new AbortController();
    running.current = abort;
    setChoice({ status: 'pending' });
    return abort;
  }
  const list = useCallback(
    async (provider: CalendarDestination): Promise<CalendarDestinationChoice | undefined> => {
      if (!client) return undefined;
      running.current?.abort();
      const abort = new AbortController();
      running.current = abort;
      setChoice({ status: 'pending' });
      const { signal } = abort;
      try {
        const result = await client.calendars(provider, signal);
        if (signal.aborted) return undefined;
        if ('status' in result) {
          setChoice({ status: 'failed', provider, reason: result.status });
          return undefined;
        }
        const choice = { ...result, provider, status: 'calendars' as const };
        setChoice(choice);
        return choice;
      } catch {
        if (!signal.aborted) setChoice({ status: 'failed', provider, reason: 'service-unavailable' });
        return undefined;
      }
    },
    [client],
  );
  async function connect(provider: CalendarDestination, locale: Locale, reconnect = false) {
    if (!client) return;
    const { signal } = begin();
    try {
      const result = await client.start(provider, locale, reconnect);
      if (signal.aborted) return;
      if ('url' in result && result.url) {
        const storage = sessionStorageOrUndefined();
        if (storage) {
          try {
            rememberAuthorizationLocale(storage, locale);
          } catch {
            // 言語を保存できない場合も認可は続行する。
          }
        }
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
  return { client, providers, choice, list, connect, updateLink, retryAvailability };
}
