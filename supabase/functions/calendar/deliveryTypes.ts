import type { CalendarProvider } from './authorization.ts';
import type { CalendarEvent, CalendarProviderAdapter, ProviderFailure } from './provider.ts';
import type { calendarRpc } from './server.ts';

export type CalendarDeliveryMode =
  | { kind: 'all-day'; timeZone?: string }
  | { kind: 'timed'; time: string; timeZone: string };

/** クライアントから件名やリンクを受け取らず、保存済みの計画と教材台帳から生成する。 */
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
  connection: CalendarConnectionSelection;
  calendarId: string;
  activities: readonly CanonicalCalendarActivity[];
  mode: CalendarDeliveryMode;
};

export type CalendarConnectionSelection = { connectionId: string; revision: number };

export type CalendarConnection = {
  id: string;
  subjectHash: string;
  credentialRevision: number;
  revision: number;
};
export type CalendarAccess =
  | { kind: 'ok'; accessToken: string; connection: CalendarConnection }
  | { kind: 'not-connected' | 'reauthorization-required' | 'stale-connection' }
  | ProviderFailure;

/** Google の予定は非公開の作成キーが一致した場合にのみ既存として扱う。 */
export type CalendarEventLookupResult =
  | { kind: 'existing'; eventId: string }
  | { kind: 'id-collision' }
  | ProviderFailure;

export type CalendarDeliveryDependencies = {
  rpc: ReturnType<typeof calendarRpc>;
  adapter: CalendarProviderAdapter;
  getAccess(expected: CalendarConnectionSelection): Promise<CalendarAccess>;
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
