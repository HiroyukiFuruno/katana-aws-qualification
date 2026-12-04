import { type FormEvent, useState } from 'react';
import { downloadFile } from '../downloadFile';
import type { Locale } from '../locales';
import type { CalendarExportFailure, CalendarMode } from './calendarExport';
import type { PlannedActivity } from './planSchedule';

export function useCalendarFileDownload(input: {
  accountId: string;
  certificationId: string;
  items: readonly PlannedActivity[];
  selected: ReadonlySet<string>;
  locale: Locale;
  mode: CalendarMode;
  disabled: boolean;
}) {
  const [state, setState] = useState<CalendarExportFailure | 'working' | 'done'>();

  async function download(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (input.disabled || state === 'working' || input.selected.size === 0) return;
    setState('working');
    const calendar = await import('./calendarExport').catch(() => undefined);
    if (!calendar) {
      setState('selection');
      return;
    }
    try {
      const file = await calendar.exportPlanCalendar({
        accountId: input.accountId,
        certificationId: input.certificationId,
        items: input.items,
        selected: input.selected,
        locale: input.locale,
        mode: input.mode,
        generatedAt: new Date(),
      });
      downloadFile(file, `kaq-${input.certificationId}.ics`, 'text/calendar;charset=utf-8');
      setState('done');
    } catch (error) {
      setState(error instanceof calendar.CalendarExportError ? error.cause : 'selection');
    }
  }

  return { state, download };
}
