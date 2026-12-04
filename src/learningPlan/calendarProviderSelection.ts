import type { CalendarDestination, DestinationAvailability } from './connectedCalendarResponse';

export const providerNames = {
  google: 'learningPlanCalendarGoogle',
  outlook: 'learningPlanCalendarOutlook',
} as const;

export type CalendarLoginProvider = CalendarDestination | 'github' | 'facebook';

export type CalendarProviderSelection = {
  primary?: DestinationAvailability;
  alternatives: DestinationAvailability[];
  manageable: DestinationAvailability[];
};

const lastProviderPrefix = 'kaq.calendar.last-provider.v1:';

function lastProviderKey(accountId: string) {
  return `${lastProviderPrefix}${encodeURIComponent(accountId)}`;
}

export function readLastCalendarProvider(
  storage: Pick<Storage, 'getItem'>,
  accountId: string,
): CalendarDestination | undefined {
  try {
    const value = storage.getItem(lastProviderKey(accountId));
    return value === 'google' || value === 'outlook' ? value : undefined;
  } catch {
    return undefined;
  }
}

export function readStoredLastCalendarProvider(accountId: string) {
  try {
    return readLastCalendarProvider(localStorage, accountId);
  } catch {
    return undefined;
  }
}

export function rememberLastCalendarProvider(
  storage: Pick<Storage, 'setItem'>,
  accountId: string,
  provider: CalendarDestination,
) {
  try {
    storage.setItem(lastProviderKey(accountId), provider);
  } catch {
    // Preference persistence is optional and must not block registration.
  }
}

export function rememberStoredLastCalendarProvider(accountId: string, provider: CalendarDestination) {
  try {
    rememberLastCalendarProvider(localStorage, accountId, provider);
  } catch {
    // Storage availability is optional.
  }
}

export function selectCalendarProviders(
  providers: readonly DestinationAvailability[],
  loginProvider?: CalendarLoginProvider,
  lastProvider?: CalendarDestination,
  preferredProvider?: CalendarDestination,
): CalendarProviderSelection {
  const retained = providers.filter(
    ({ available, connection, retained }) => available || connection || retained,
  );
  const manageable = retained.filter(({ connected, retained }) => connected || retained);
  const providerLogin = loginProvider === 'google' || loginProvider === 'outlook';
  const candidates = providerLogin
    ? retained.filter(
        ({ provider, connected }) =>
          provider === loginProvider || provider === preferredProvider || connected,
      )
    : retained;
  const connected = candidates.filter(({ available, connected }) => available && connected);
  const loginConnected = connected.find(({ provider }) => provider === loginProvider);
  const preferredCandidate = candidates.find(({ provider }) => provider === preferredProvider);
  const loginCandidate = candidates.find(({ provider }) => provider === loginProvider);
  const primary =
    preferredProvider !== undefined
      ? preferredCandidate?.available
        ? preferredCandidate
        : undefined
      : (loginConnected ??
        (providerLogin && loginCandidate?.available
          ? loginCandidate
          : connected.length === 1
            ? connected[0]
            : connected.length > 1 && lastProvider
              ? connected.find(({ provider }) => provider === lastProvider)
              : undefined));
  return {
    primary,
    alternatives: candidates.filter(
      ({ available, provider }) => available && provider !== primary?.provider,
    ),
    manageable,
  };
}
