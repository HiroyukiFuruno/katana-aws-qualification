import type { CalendarPrincipal, CalendarProvider } from './authorization.ts';
import type { CalendarEvent, CalendarProviderAdapter, ProviderFailure } from './provider.ts';
import type { calendarRpc } from './server.ts';

export type CalendarDeliveryMode =
  | { kind: 'all-day' }
  | { kind: 'timed'; time: string; timeZone: string };

/** These values must be reconstructed from the saved plan and the server catalog. */
export type CanonicalCalendarActivity = {
  id: string;
  kind: 'lesson' | 'applied' | 'review' | 'mock';
  date: string;
  minutes: number;
  title: string;
  href: string;
};

export type CalendarDeliveryRequest = {
  provider: CalendarProvider;
  certificationId: string;
  learningPlanRevision: number;
  calendarId: string;
  activities: readonly CanonicalCalendarActivity[];
  mode: CalendarDeliveryMode;
};

export type CalendarConnection = { id: string; credentialRevision: number; revision: number };
export type CalendarAccess =
  | { kind: 'ok'; accessToken: string; connection: CalendarConnection }
  | { kind: 'not-connected' | 'reauthorization-required' | 'stale-connection' }
  | ProviderFailure;

/** A Google implementation must verify the stored private source key before reporting existing. */
export type CalendarEventLookupResult =
  | { kind: 'existing'; eventId: string }
  | { kind: 'id-collision' }
  | ProviderFailure;

export type CalendarDeliveryDependencies = {
  rpc: ReturnType<typeof calendarRpc>;
  adapter: CalendarProviderAdapter;
  getAccess(principal: CalendarPrincipal, provider: CalendarProvider): Promise<CalendarAccess>;
  lookupEvent?: (accessToken: string, event: CalendarEvent) => Promise<CalendarEventLookupResult>;
};

export type CalendarDeliveryResult = {
  activityId: string;
  status:
    | 'created'
    | 'existing'
    | 'unknown'
    | 'retryable'
    | 'failed'
    | 'calendar-unavailable'
    | 'access-unavailable';
  reason?:
    | 'reauthorize'
    | 'permission'
    | 'calendar-missing'
    | 'invalid-request'
    | 'provider-unavailable'
    | 'retry-later';
};
