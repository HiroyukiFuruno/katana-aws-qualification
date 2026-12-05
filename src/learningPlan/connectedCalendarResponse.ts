import type { CalendarMode } from './calendarPreview';

export type CalendarDeliveryMode =
  | { kind: 'all-day'; timeZone?: string }
  | Extract<CalendarMode, { kind: 'timed' }>;

export type CalendarDestination = 'google' | 'outlook';
export type CalendarStatus = { status: string };
export type DestinationAvailability = {
  provider: CalendarDestination;
  available: boolean;
  reauthorization?: boolean;
  connected: boolean;
  connection?: CalendarConnectionRevision;
  retained?: CalendarConnectionRevision;
};
export type CalendarConnectionRevision = { connectionId: string; revision: number };
const deliveryStatuses = [
  'created',
  'existing',
  'unknown',
  'retryable',
  'failed',
  'calendar-unavailable',
  'access-unavailable',
] as const;
const deliveryReasons = [
  'reauthorize',
  'permission',
  'calendar-missing',
  'invalid-request',
  'provider-unavailable',
  'retry-later',
] as const;
export type CalendarDeliveryOutcome = {
  activityId: string;
  status: (typeof deliveryStatuses)[number];
  reason?: (typeof deliveryReasons)[number];
};
export type CalendarChoices = CalendarConnectionRevision & {
  calendars: { id: string; name: string }[];
};

export type CalendarConfirmation = {
  provider: CalendarDestination;
  connection: CalendarConnectionRevision;
  certificationId: string;
  learningPlanRevision: number;
  calendarId: string;
  mode: CalendarDeliveryMode;
};

export function validIanaTimeZone(value: string) {
  if (!/^(?:UTC|[A-Za-z_]+(?:\/[A-Za-z0-9_.+-]+)+)$/u.test(value)) return false;
  try {
    return Boolean(new Intl.DateTimeFormat('en', { timeZone: value }).resolvedOptions().timeZone);
  } catch {
    return false;
  }
}

export function browserIanaTimeZone() {
  const value = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return validIanaTimeZone(value) ? value : '';
}
export function connectionRevision(value: unknown): CalendarConnectionRevision | undefined {
  const connection = record(value);
  if (
    !connection ||
    typeof connection.connectionId !== 'string' ||
    typeof connection.revision !== 'number' ||
    !Number.isSafeInteger(connection.revision) ||
    connection.revision < 0
  )
    return undefined;
  return { connectionId: connection.connectionId, revision: connection.revision };
}

export function record(value: unknown): Record<string, unknown> | undefined {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : undefined;
}

export function readDeliveryOutcomes(
  value: unknown[],
  activityIds: string[],
): CalendarDeliveryOutcome[] {
  const expected = new Set(activityIds);
  const outcomes = value.map((entry: unknown) => {
    const fields = record(entry);
    const id = fields?.activityId;
    const status = deliveryStatuses.find((status) => status === fields?.status);
    if (typeof id !== 'string' || !expected.delete(id) || !status)
      throw new Error('Invalid calendar delivery result.');
    const reason = deliveryReasons.find((reason) => reason === fields?.reason);
    return { activityId: id, status, reason };
  });
  if (expected.size !== 0) throw new Error('Missing calendar delivery result.');
  return outcomes;
}
