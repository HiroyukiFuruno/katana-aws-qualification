import { type Locale, localePath, locales } from '../locales';

export type CalendarAuthorizationProvider = 'google' | 'outlook';
export type CalendarAuthorizationStatus =
  | 'connected'
  | 'different-account'
  | 'stale-attempt'
  | 'invalid-attempt'
  | 'denied'
  | 'reauthorization-required'
  | 'provider-error'
  | 'unauthorized'
  | 'unavailable';

const statuses = new Set<CalendarAuthorizationStatus>([
  'connected',
  'different-account',
  'stale-attempt',
  'invalid-attempt',
  'denied',
  'reauthorization-required',
  'provider-error',
  'unauthorized',
  'unavailable',
]);

export const calendarAuthorizationLocaleKey = 'kaq.calendar.authorization.locale.v1';

export function rememberedAuthorizationLocale(storage: Pick<Storage, 'getItem'>): Locale {
  const value = storage.getItem(calendarAuthorizationLocaleKey);
  return locales.includes(value as Locale) ? (value as Locale) : 'en';
}

export function rememberAuthorizationLocale(storage: Pick<Storage, 'setItem'>, locale: Locale) {
  storage.setItem(calendarAuthorizationLocaleKey, locale);
}

export function providerFromDocument(
  value: string | undefined,
): CalendarAuthorizationProvider | undefined {
  return value === 'google' || value === 'outlook' ? value : undefined;
}

export function callbackPayload(search: string, provider: CalendarAuthorizationProvider) {
  const parameters = new URLSearchParams(search);
  const code = parameters.get('code');
  return {
    action: 'complete' as const,
    provider,
    state: parameters.get('state') ?? '',
    ...(code && code.length <= 4096 ? { code } : {}),
    denied: parameters.get('error') === 'access_denied',
  };
}

export function completeResponse(value: unknown, fallback: Locale = 'en') {
  if (!value || typeof value !== 'object' || !('status' in value) || typeof value.status !== 'string')
    return undefined;
  if (!statuses.has(value.status as CalendarAuthorizationStatus)) return undefined;
  const locale =
    'locale' in value && typeof value.locale === 'string' && locales.includes(value.locale as Locale)
      ? (value.locale as Locale)
      : fallback;
  return { status: value.status as CalendarAuthorizationStatus, locale };
}

export function planDestination(
  locale: Locale,
  status: CalendarAuthorizationStatus,
  provider?: CalendarAuthorizationProvider,
) {
  const reconnect = status === 'reauthorization-required' && provider ? `-${provider}` : '';
  return `${localePath(locale, 'dashboard/plan')}#calendar-${status}${reconnect}`;
}
