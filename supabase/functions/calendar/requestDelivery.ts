import type { Locale } from '../../../src/locales.ts';
import type { CalendarProvider } from './authorization.ts';
import { calendarLocale } from './canonicalDelivery.ts';
import { validCalendarTiming, validIanaTimeZone } from './deliveryTiming.ts';
import type { CalendarConnectionSelection, CalendarDeliveryMode } from './deliveryTypes.ts';

const stableId = /^[a-z0-9]+(?:-[a-z0-9]+)*$/u;
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/iu;

export type CalendarDeliverySelection = {
  action: 'deliver';
  provider: CalendarProvider;
  locale: Locale;
  certificationId: string;
  learningPlanRevision: number;
  connection: CalendarConnectionSelection;
  calendarId: string;
  activityIds: string[];
  mode: CalendarDeliveryMode;
};

function validActivityId(value: unknown): value is string {
  return typeof value === 'string' && value.length <= 96 && stableId.test(value);
}

export function calendarConnectionSelection(value: unknown): CalendarConnectionSelection | undefined {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return undefined;
  const { connectionId, revision } = value as Record<string, unknown>;
  if (
    typeof connectionId !== 'string' ||
    !uuid.test(connectionId) ||
    typeof revision !== 'number' ||
    !Number.isSafeInteger(revision) ||
    revision < 0
  )
    return undefined;
  return { connectionId, revision };
}

function eventTiming(value: unknown, provider: CalendarProvider): CalendarDeliveryMode | undefined {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return undefined;
  const { kind, time, timeZone } = value as Record<string, unknown>;
  if (kind === 'all-day') {
    if (provider === 'outlook')
      return typeof timeZone === 'string' && validIanaTimeZone(timeZone)
        ? { kind, timeZone }
        : undefined;
    return timeZone === undefined ? { kind } : undefined;
  }
  if (
    kind !== 'timed' ||
    typeof time !== 'string' ||
    typeof timeZone !== 'string' ||
    timeZone.length > 96
  )
    return undefined;
  const mode = { kind, time, timeZone } as const;
  return validCalendarTiming(mode) ? mode : undefined;
}

export function calendarDeliverySelection(
  value: Record<string, unknown>,
  provider: CalendarProvider,
): CalendarDeliverySelection | undefined {
  const { locale, certificationId, learningPlanRevision, calendarId, activityIds } = value;
  const connection = calendarConnectionSelection(value.connection);
  const mode = eventTiming(value.mode, provider);
  if (
    !calendarLocale(locale) ||
    typeof certificationId !== 'string' ||
    certificationId.length > 96 ||
    !stableId.test(certificationId) ||
    typeof learningPlanRevision !== 'number' ||
    !Number.isSafeInteger(learningPlanRevision) ||
    learningPlanRevision < 0 ||
    typeof calendarId !== 'string' ||
    !calendarId ||
    calendarId.length > 1024 ||
    !Array.isArray(activityIds) ||
    activityIds.length === 0 ||
    activityIds.length > 150 ||
    new Set(activityIds).size !== activityIds.length ||
    !activityIds.every(validActivityId) ||
    !connection ||
    !mode
  )
    return undefined;
  return {
    action: 'deliver',
    provider,
    locale,
    certificationId,
    learningPlanRevision,
    connection,
    calendarId,
    activityIds,
    mode,
  };
}
