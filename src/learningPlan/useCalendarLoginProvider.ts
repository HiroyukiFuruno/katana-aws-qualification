import { useEffect, useRef, useState } from 'react';
import { useAccount } from '../auth/AuthContext';
import type { CurrentAuthProvider } from '../auth/currentProvider';
import type { AccountAuth, AuthState } from '../auth/types';
import type { CalendarDestination } from './connectedCalendarClient';

export type CalendarLoginProvider = CalendarDestination | 'unknown';
export type CalendarLoginProviderState =
  | { status: 'loading' }
  | { status: 'ready'; provider: CalendarLoginProvider };

type Snapshot = {
  service: AccountAuth | null;
  state: AuthState | null;
  result: CalendarLoginProviderState;
};

export function calendarProviderFor(provider: CurrentAuthProvider): CalendarLoginProvider {
  if (provider === 'google') return 'google';
  if (provider === 'microsoft') return 'outlook';
  return 'unknown';
}

export function useCalendarLoginProvider(): CalendarLoginProviderState {
  const { service, state } = useAccount();
  const [snapshot, setSnapshot] = useState<Snapshot>({
    service: null,
    state: null,
    result: { status: 'loading' },
  });
  const requestRef = useRef(0);
  const result =
    snapshot.service === service && snapshot.state === state
      ? snapshot.result
      : { status: 'loading' as const };

  useEffect(() => {
    const request = requestRef.current + 1;
    requestRef.current = request;
    const account = state.status === 'ready' ? state.account : null;
    if (!account || !service?.getCurrentProvider) {
      setSnapshot({ service, state, result: { status: 'ready', provider: 'unknown' } });
      return;
    }
    let active = true;
    void service
      .getCurrentProvider(account.id)
      .then((provider) => {
        if (active && requestRef.current === request) {
          setSnapshot({
            service,
            state,
            result: { status: 'ready', provider: calendarProviderFor(provider) },
          });
        }
      })
      .catch(() => {
        if (active && requestRef.current === request) {
          setSnapshot({ service, state, result: { status: 'ready', provider: 'unknown' } });
        }
      });
    return () => {
      active = false;
    };
  }, [service, state]);

  return result;
}
