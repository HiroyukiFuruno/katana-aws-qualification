import type { CalendarPrincipal } from './authorization.ts';
import { mapDeliveryBatch } from './deliveryBatch.ts';
import {
  calendarTimings,
  validCalendarDate,
  validCalendarTiming,
  validCalendarUrl,
} from './deliveryTiming.ts';
import type {
  CalendarDeliveryDependencies,
  CalendarDeliveryRequest,
  CalendarDeliveryResult,
} from './deliveryTypes.ts';
import { deliverCalendarActivity } from './deliveryWorker.ts';
import { CalendarStorageError } from './server.ts';

const activityId = /^[a-z0-9]+(?:-[a-z0-9]+)*$/u;
const certificationId = /^[a-z0-9]+(?:-[a-z0-9]+)*$/u;

function assertRequest(input: CalendarDeliveryRequest) {
  if (
    !certificationId.test(input.certificationId) ||
    !Number.isSafeInteger(input.learningPlanRevision) ||
    input.learningPlanRevision < 0 ||
    !input.calendarId ||
    input.calendarId.length > 1024 ||
    input.activities.length === 0 ||
    input.activities.length > 150 ||
    new Set(input.activities.map(({ id }) => id)).size !== input.activities.length ||
    !validCalendarTiming(input.mode)
  )
    throw new TypeError('Invalid calendar delivery request.');
  for (const item of input.activities) {
    if (
      !activityId.test(item.id) ||
      !['lesson', 'applied', 'review', 'mock'].includes(item.kind) ||
      !validCalendarDate(item.date) ||
      !Number.isSafeInteger(item.minutes) ||
      item.minutes < 1 ||
      item.minutes > 1440 ||
      !item.title.trim() ||
      item.title.length > 1024 ||
      !validCalendarUrl(item.href)
    )
      throw new TypeError('Invalid canonical calendar activity.');
  }
}

function unavailable(
  input: CalendarDeliveryRequest,
  status: CalendarDeliveryResult['status'],
  reason?: CalendarDeliveryResult['reason'],
) {
  return input.activities.map(({ id }) => ({ activityId: id, status, ...(reason ? { reason } : {}) }));
}

export async function deliverCalendarActivities(
  dependencies: CalendarDeliveryDependencies,
  principal: CalendarPrincipal,
  input: CalendarDeliveryRequest,
): Promise<CalendarDeliveryResult[]> {
  assertRequest(input);
  const timings = calendarTimings(input.activities, input.mode);
  const access = await dependencies.getAccess(input.connection);
  if (access.kind === 'stale-connection') throw new CalendarStorageError('PT412');
  if (access.kind !== 'ok') {
    const needsSignIn = access.kind === 'not-connected' || access.kind === 'reauthorization-required';
    return unavailable(
      input,
      needsSignIn ? 'access-unavailable' : 'calendar-unavailable',
      needsSignIn ? 'reauthorize' : 'provider-unavailable',
    );
  }
  const calendars = await dependencies.adapter.listCalendars(access.accessToken);
  if (calendars.kind !== 'ok') {
    const missing = calendars.kind === 'not-found';
    return unavailable(
      input,
      missing ? 'calendar-unavailable' : 'access-unavailable',
      missing ? 'calendar-missing' : 'reauthorize',
    );
  }
  if (!calendars.calendars.some(({ id }) => id === input.calendarId))
    return unavailable(input, 'calendar-unavailable', 'calendar-missing');
  return mapDeliveryBatch(input.activities, async (item) => {
    const timing = timings.get(item.id);
    if (!timing) throw new Error('Calendar activity timing was not prepared.');
    return deliverCalendarActivity(dependencies, principal, input, access, item, timing);
  });
}
