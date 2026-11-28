import { type FormEvent, useState } from 'react';
import { downloadFile } from '../downloadFile';
import { usePreferences } from '../preferences';
import { CalendarImportHelp } from './CalendarImportHelp';
import type { CalendarExportFailure } from './calendarExport';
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
  items,
  disabled,
}: {
  accountId: string;
  certificationId: string;
  items: readonly PlannedActivity[];
  disabled: boolean;
}) {
  const { locale, t } = usePreferences();
  const [selected, setSelected] = useState<Set<string>>(() => new Set());
  const [timed, setTimed] = useState(false);
  const [time, setTime] = useState('');
  const [timeZone, setTimeZone] = useState(() => Intl.DateTimeFormat().resolvedOptions().timeZone);
  const [state, setState] = useState<CalendarExportFailure | 'working' | 'done'>();
  const failure = state && state !== 'working' && state !== 'done' ? messagesByError[state] : undefined;
  const date = new Intl.DateTimeFormat(locale, { timeZone: 'UTC', dateStyle: 'medium' });
  const minute = new Intl.NumberFormat(locale, { style: 'unit', unit: 'minute' });
  const busy = disabled || state === 'working';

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
        mode: timed ? { kind: 'timed', time, timeZone: timeZone.trim() } : { kind: 'all-day' },
      });
      downloadFile(file, `kaq-${certificationId}.ics`, 'text/calendar;charset=utf-8');
      setState('done');
    } catch (error) {
      setState(error instanceof calendar.CalendarExportError ? error.cause : 'selection');
    }
  }

  return (
    <details className="plan-calendar disclosure">
      <summary>{t('learningPlanCalendarExport')}</summary>
      <form className="layout-stack" onSubmit={submit} aria-busy={state === 'working'}>
        <fieldset className="layout-stack" disabled={busy}>
          <legend>{t('learningPlanCalendarEvents')}</legend>
          <div className="plan-calendar-selection">
            <button type="button" onClick={() => setSelected(new Set(items.map(({ id }) => id)))}>
              {t('learningPlanCalendarSelectAll')}
            </button>
            <button type="button" disabled={selected.size === 0} onClick={() => setSelected(new Set())}>
              {t('learningPlanCalendarClear')}
            </button>
          </div>
          <p role="status">{t('learningPlanCalendarCount', { count: selected.size })}</p>
          <ul className="plan-calendar-items">
            {items.map(({ id, title, date: plannedOn, minutes }) => (
              <li key={id}>
                <label className="choice">
                  <input
                    type="checkbox"
                    checked={selected.has(id)}
                    onChange={({ currentTarget: { checked } }) =>
                      setSelected((value) => {
                        const next = new Set(value);
                        if (checked) next.add(id);
                        else next.delete(id);
                        return next;
                      })
                    }
                  />
                  <span>
                    <strong>{title}</strong>
                    <small>
                      <time dateTime={plannedOn}>{date.format(new Date(`${plannedOn}T00:00:00Z`))}</time>
                      {' · '}
                      {minute.format(minutes)}
                    </small>
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </fieldset>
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
        <CalendarImportHelp />
      </form>
    </details>
  );
}
