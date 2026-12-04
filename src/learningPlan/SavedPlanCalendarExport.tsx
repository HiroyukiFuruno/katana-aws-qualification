import { useCallback, useState } from 'react';
import { usePreferences } from '../preferences';
import { CalendarImportHelp } from './CalendarImportHelp';
import { CalendarProviderConnections, connectedCalendarsEnabled } from './CalendarProviderConnections';
import { CalendarRegistration } from './CalendarRegistration';
import { safeRememberCalendarAuthorizationReturn } from './calendarAuthorizationReturn';
import { sessionStorageOrUndefined } from './calendarAuthorizationStorage';
import type { CalendarMode } from './calendarExport';
import { messagesByError } from './calendarExportMessages';
import { PlanCalendarActivityPicker } from './PlanCalendarActivityPicker';
import { PlanCalendarTiming } from './PlanCalendarTiming';
import type { PlannedActivity } from './planSchedule';
import { useCalendarFileDownload } from './useCalendarFileDownload';
import { useCalendarLoginProvider } from './useCalendarLoginProvider';
import { useRestoreCalendarAuthorizationReturn } from './useRestoreCalendarAuthorizationReturn';
import './plan-calendar.css';

export function SavedPlanCalendarExport({
  accountId,
  certificationId,
  revision,
  items,
  disabled,
}: {
  accountId: string;
  certificationId: string;
  revision: number;
  items: readonly PlannedActivity[];
  disabled: boolean;
}) {
  const { locale, t } = usePreferences();
  const loginState = useCalendarLoginProvider();
  const [selected, setSelected] = useState<ReadonlySet<string>>(() => new Set());
  const [timed, setTimed] = useState(false);
  const [time, setTime] = useState('');
  const [timeZone, setTimeZone] = useState(() => Intl.DateTimeFormat().resolvedOptions().timeZone);
  const [opened, setOpened] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [restoreFailed, setRestoreFailed] = useState(false);
  const [registering, setRegistering] = useState(false);
  const [restoredProvider, setRestoredProvider] = useState<'google' | 'outlook'>();
  const openRestored = useCallback((value: boolean) => {
    setExpanded(value);
    if (value) setOpened(true);
  }, []);
  const mode: CalendarMode = timed
    ? { kind: 'timed', time, timeZone: timeZone.trim() }
    : { kind: 'all-day' };
  const { state, download } = useCalendarFileDownload({
    accountId,
    certificationId,
    items,
    selected,
    locale,
    mode,
    disabled: disabled || registering,
  });
  const failure = state && state !== 'working' && state !== 'done' ? messagesByError[state] : undefined;
  const busy = disabled || state === 'working' || registering;
  const resolvedLoginProvider =
    loginState.status === 'ready' && loginState.provider !== 'unknown' ? loginState.provider : undefined;

  useRestoreCalendarAuthorizationReturn({
    accountId,
    certificationId,
    revision,
    items,
    setSelected,
    setTimed,
    setTime,
    setTimeZone,
    setOpened: openRestored,
    onInvalid: () => {
      setRestoreFailed(true);
      openRestored(true);
    },
    onRestored: setRestoredProvider,
  });

  return (
    <details
      className="plan-calendar disclosure"
      open={expanded}
      onToggle={(event) => {
        setExpanded(event.currentTarget.open);
        if (event.currentTarget.open) setOpened(true);
      }}
    >
      <summary>
        {t(connectedCalendarsEnabled ? 'learningPlanCalendarActions' : 'learningPlanCalendarExport')}
      </summary>
      <form className="layout-stack" onSubmit={download} aria-busy={state === 'working'}>
        {restoreFailed && <p role="alert">{t('learningPlanCalendarPlanChanged')}</p>}
        <PlanCalendarActivityPicker
          items={items}
          selected={selected}
          setSelected={setSelected}
          disabled={busy}
        />
        <PlanCalendarTiming
          timed={timed}
          time={time}
          timeZone={timeZone}
          disabled={busy}
          onTimed={setTimed}
          onTime={setTime}
          onTimeZone={setTimeZone}
        />
        {opened && connectedCalendarsEnabled && loginState.status === 'loading' && (
          <p role="status">{t('accountLoading')}</p>
        )}
        {opened && connectedCalendarsEnabled && loginState.status === 'ready' && (
          <CalendarProviderConnections
            key={accountId}
            accountId={accountId}
            disabled={busy}
            loginProvider={resolvedLoginProvider}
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
            confirmation={({ client, provider, connection, calendar, onRegistered }) => (
              <CalendarRegistration
                key={JSON.stringify([provider, connection, calendar.id, [...selected], mode, locale])}
                client={client}
                disabled={busy}
                onBusy={setRegistering}
                onRegistered={onRegistered}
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
        )}
        <button
          type="submit"
          className={connectedCalendarsEnabled ? undefined : 'primary'}
          disabled={busy || selected.size === 0}
        >
          {t('learningPlanCalendarDownload')}
        </button>
        {state === 'done' && <p role="status">{t('learningPlanCalendarDownloaded')}</p>}
        {failure && <p role="alert">{t(failure)}</p>}
        <CalendarImportHelp />
      </form>
    </details>
  );
}
