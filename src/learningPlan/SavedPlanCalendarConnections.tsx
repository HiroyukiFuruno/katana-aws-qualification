import type { Locale } from '../locales';
import { CalendarProviderConnections } from './CalendarProviderConnections';
import { CalendarRegistration } from './CalendarRegistration';
import { safeRememberCalendarAuthorizationReturn } from './calendarAuthorizationReturn';
import { sessionStorageOrUndefined } from './calendarAuthorizationStorage';
import type { CalendarMode } from './calendarExport';
import type { CalendarLoginProvider } from './calendarProviderSelection';
import type { PlannedActivity } from './planSchedule';

export function SavedPlanCalendarConnections({
  accountId,
  certificationId,
  revision,
  items,
  selected,
  mode,
  locale,
  busy,
  loginProvider,
  restoredProvider,
  onBusy,
}: {
  accountId: string;
  certificationId: string;
  revision: number;
  items: readonly PlannedActivity[];
  selected: ReadonlySet<string>;
  mode: CalendarMode;
  locale: Locale;
  busy: boolean;
  loginProvider?: CalendarLoginProvider;
  restoredProvider?: 'google' | 'outlook';
  onBusy(value: boolean): void;
}) {
  return (
    <CalendarProviderConnections
      key={accountId}
      accountId={accountId}
      disabled={busy}
      loginProvider={loginProvider}
      preferredProvider={restoredProvider}
      beforeAuthorize={(provider) =>
        safeRememberCalendarAuthorizationReturn(sessionStorageOrUndefined(), {
          accountId,
          certificationId,
          revision,
          selected: [...selected],
          mode,
          locale,
          provider,
        })
      }
      confirmation={({ client, provider, connection, calendar, onRegistered: register }) => (
        <CalendarRegistration
          key={JSON.stringify([provider, connection, calendar.id, [...selected], mode, locale])}
          client={client}
          disabled={busy}
          onBusy={onBusy}
          onRegistered={register}
          destination={calendar.name}
          request={{
            provider,
            connection,
            certificationId,
            learningPlanRevision: revision,
            calendarId: calendar.id,
            mode,
          }}
          input={{ items, selected, mode }}
        />
      )}
    />
  );
}
