import type { CalendarExportFailure } from './calendarExport';

export const messagesByError = {
  selection: 'learningPlanCalendarError',
  date: 'learningPlanCalendarDateInvalid',
  time: 'learningPlanCalendarTimeInvalid',
  overlap: 'learningPlanCalendarOverlap',
} as const satisfies Record<CalendarExportFailure, string>;
