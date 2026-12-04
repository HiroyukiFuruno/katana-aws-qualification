import type { CalendarAuthorizationProvider } from '../calendarAuthorization/relayContract';
import type { Message } from '../messages';
import type { CalendarDeliveryOutcome } from './connectedCalendarResponse';

const outcomes = {
  connected: 'learningPlanCalendarConnected',
  disconnected: 'learningPlanCalendarDisconnected',
  forgotten: 'learningPlanCalendarForgotten',
  denied: 'learningPlanCalendarConsentDenied',
  'different-account': 'learningPlanCalendarAccountMismatch',
  'reauthorization-required': 'learningPlanCalendarConnectionExpired',
  unauthorized: 'learningPlanSignInToSave',
  forbidden: 'learningPlanCalendarPermissionLost',
  'not-found': 'learningPlanCalendarDestinationMissing',
  'provider-unavailable': 'learningPlanCalendarConnectionUnavailable',
  'authorization-in-progress': 'learningPlanCalendarConsentInProgress',
  'stale-connection': 'learningPlanCalendarConnectionChanged',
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

export function calendarCallbackOutcome(fragment: string) {
  const reconnect = fragment.match(/^#calendar-reauthorization-required-(google|outlook)$/u);
  if (reconnect)
    return {
      status: 'reauthorization-required' as const,
      provider: reconnect[1] as CalendarAuthorizationProvider,
    };
  const status = fragment.match(/^#calendar-([a-z-]+)$/u)?.[1];
  return status && Object.hasOwn(outcomes, status) ? { status } : undefined;
}

export function readCalendarCallbackOutcome() {
  return calendarCallbackOutcome(window.location.hash);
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

export function calendarDeliveryProblem(result: Record<string, unknown>): Message {
  const messages = {
    'stale-plan': 'learningPlanCalendarPlanChanged',
    'stale-connection': 'learningPlanCalendarConnectionChanged',
    'invalid-event-time': 'learningPlanCalendarTimeInvalid',
    'provider-unavailable': 'learningPlanCalendarConnectionUnavailable',
  } as const;
  const status = typeof result.status === 'string' ? result.status : '';
  return Object.hasOwn(messages, status)
    ? messages[status as keyof typeof messages]
    : 'learningPlanCalendarConnectionError';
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
