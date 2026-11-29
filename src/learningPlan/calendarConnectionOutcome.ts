import type { CalendarDeliveryOutcome } from './connectedCalendarResponse';

const outcomes = {
  connected: 'learningPlanCalendarConnected',
  disconnected: 'learningPlanCalendarDisconnected',
  denied: 'learningPlanCalendarConsentDenied',
  'different-account': 'learningPlanCalendarAccountMismatch',
  'reauthorization-required': 'learningPlanCalendarConnectionExpired',
  unauthorized: 'learningPlanSignInToSave',
  forbidden: 'learningPlanCalendarPermissionLost',
  'not-found': 'learningPlanCalendarDestinationMissing',
  'provider-unavailable': 'learningPlanCalendarConnectionUnavailable',
  'authorization-in-progress': 'learningPlanCalendarConsentInProgress',
  'invalid-attempt': 'learningPlanCalendarConnectionError',
  'stale-attempt': 'learningPlanCalendarConnectionError',
  'provider-error': 'learningPlanCalendarConnectionError',
  unavailable: 'learningPlanCalendarConnectionUnavailable',
} as const;

export function calendarConnectionMessage(status: string) {
  return Object.hasOwn(outcomes, status)
    ? outcomes[status as keyof typeof outcomes]
    : 'learningPlanCalendarConnectionError';
}

export function readCalendarCallbackOutcome() {
  const status = window.location.hash.match(/^#calendar-([a-z-]+)$/u)?.[1];
  return status && Object.hasOwn(outcomes, status) ? status : undefined;
}

const outcomeMessages = {
  created: 'learningPlanCalendarRegistered',
  existing: 'learningPlanCalendarAlreadyRegistered',
  unknown: 'learningPlanCalendarDeliveryUncertain',
  retryable: 'learningPlanCalendarDeliveryRetryable',
  failed: 'learningPlanCalendarDeliveryFailed',
  'calendar-unavailable': 'learningPlanCalendarDestinationMissing',
  'access-unavailable': 'learningPlanCalendarConnectionExpired',
} as const satisfies Record<CalendarDeliveryOutcome['status'], string>;

export function deliveryOutcomeMessage(result: CalendarDeliveryOutcome) {
  if (result.reason === 'permission') return 'learningPlanCalendarPermissionLost';
  if (result.reason === 'reauthorize') return 'learningPlanCalendarConnectionExpired';
  return outcomeMessages[result.status];
}

export function calendarPreviewError(error: unknown) {
  const cause = error instanceof Error && 'cause' in error ? error.cause : undefined;
  switch (cause) {
    case 'overlap':
      return 'learningPlanCalendarOverlap';
    case 'date':
      return 'learningPlanCalendarDateInvalid';
    case 'time':
      return 'learningPlanCalendarTimeInvalid';
    default:
      return 'learningPlanCalendarConnectionError';
  }
}
