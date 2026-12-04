import type { Locale } from '../locales';
import type { CalendarMode, previewPlanCalendar } from './calendarPreview';

type CalendarPreview = ReturnType<typeof previewPlanCalendar>;

export function registrationSchedule(
  locale: Locale,
  review: CalendarPreview | undefined,
  mode: CalendarMode,
) {
  return (
    review &&
    new Intl.DateTimeFormat(locale, {
      dateStyle: 'medium',
      ...(mode.kind === 'timed' ? { timeStyle: 'short', timeZone: mode.timeZone } : { timeZone: 'UTC' }),
    })
  );
}
