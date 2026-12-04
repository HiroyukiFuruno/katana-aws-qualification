import type { Locale } from '../locales';
import type { CalendarMode, CalendarPreviewInput, previewPlanCalendar } from './calendarPreview';
import type { CalendarConfirmation, createConnectedCalendarClient } from './connectedCalendarClient';

export type CalendarRegistrationProps = {
  client: ReturnType<typeof createConnectedCalendarClient>;
  destination: string;
  request: CalendarConfirmation;
  input: CalendarPreviewInput;
  disabled: boolean;
  onBusy(value: boolean): void;
  onRegistered?(): void;
  onConnectionChanged?(calendarId?: string): void;
};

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
