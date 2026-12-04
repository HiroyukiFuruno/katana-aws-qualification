import { type FormEvent, useState } from 'react';
import { downloadFile } from '../downloadFile';
import { usePreferences } from '../preferences';
import { CalendarImportHelp } from './CalendarImportHelp';
import { CalendarProviderConnections, connectedCalendarsEnabled } from './CalendarProviderConnections';
import { CalendarRegistration } from './CalendarRegistration';
import type { CalendarExportFailure, CalendarMode } from './calendarExport';
import { PlanCalendarActivityPicker } from './PlanCalendarActivityPicker';
import { PlanCalendarTiming } from './PlanCalendarTiming';
import type { PlannedActivity } from './planSchedule';
import './plan-calendar.css';

const messagesByError = {
  selection: 'learningPlanCalendarError',
  date: 'learningPlanCalendarDateInvalid',
  time: 'learningPlanCalendarTimeInvalid',
  overlap: 'learningPlanCalendarOverlap',
} as const satisfies Record<CalendarExportFailure, string>;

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
  const [selected, setSelected] = useState<ReadonlySet<string>>(() => new Set());
  const [timed, setTimed] = useState(false);
  const [time, setTime] = useState('');
  const [timeZone, setTimeZone] = useState(() => Intl.DateTimeFormat().resolvedOptions().timeZone);
  const [state, setState] = useState<CalendarExportFailure | 'working' | 'done'>();
  const failure = state && state !== 'working' && state !== 'done' ? messagesByError[state] : undefined;
  const [opened, setOpened] = useState(false);
  const [registering, setRegistering] = useState(false);
  const mode: CalendarMode = timed
    ? { kind: 'timed', time, timeZone: timeZone.trim() }
    : { kind: 'all-day' };
  const busy = disabled || state === 'working' || registering;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || selected.size === 0) return;
    setState('working');
    const calendar = await import('./calendarExport').catch(() => undefined);
    if (!calendar) {
      setState('selection');
      return;
    }
    try {
      const file = await calendar.exportPlanCalendar({
        accountId,
        certificationId,
        items,
        selected,
        locale,
        generatedAt: new Date(),
        mode,
      });
      downloadFile(file, `kaq-${certificationId}.ics`, 'text/calendar;charset=utf-8');
      setState('done');
    } catch (error) {
      setState(error instanceof calendar.CalendarExportError ? error.cause : 'selection');
    }
  }

  return (
    <details
      className="plan-calendar disclosure"
      onToggle={(event) => {
        if (event.currentTarget.open) setOpened(true);
      }}
    >
      <summary>
        {t(connectedCalendarsEnabled ? 'learningPlanCalendarActions' : 'learningPlanCalendarExport')}
      </summary>
      <form className="layout-stack" onSubmit={submit} aria-busy={state === 'working'}>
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
        <button type="submit" className="primary" disabled={busy || selected.size === 0}>
          {t('learningPlanCalendarDownload')}
        </button>
        {state === 'done' && <p role="status">{t('learningPlanCalendarDownloaded')}</p>}
        {failure && <p role="alert">{t(failure)}</p>}
        {opened && connectedCalendarsEnabled && (
          <CalendarProviderConnections
            key={accountId}
            accountId={accountId}
            disabled={busy}
            confirmation={({ client, provider, connection, calendar }) => (
              <CalendarRegistration
                key={JSON.stringify([provider, connection, calendar.id, [...selected], mode, locale])}
                client={client}
                disabled={busy}
                onBusy={setRegistering}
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
        <CalendarImportHelp />
      </form>
    </details>
  );
}
