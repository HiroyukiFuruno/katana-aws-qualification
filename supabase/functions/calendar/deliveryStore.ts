import type { CalendarPrincipal } from './authorization.ts';
import type { CalendarDeliveryResult } from './deliveryTypes.ts';
import type { CalendarEventResult } from './provider.ts';
import { CalendarStorageError, type calendarRpc } from './server.ts';

export type Reservation = {
  delivery_id: string;
  delivery_state: string;
  delivery_revision: number;
  provider_request_key: string;
};
export type Claim = {
  provider_request_key: string;
  credential_revision: number;
  delivery_revision: number;
};
type Stored =
  | { state: 'created' | 'existing'; eventId: string }
  | { state: 'unknown' | 'failed'; error: string }
  | { state: 'retryable'; error: string; retryAfterSeconds?: number };

function responseRow(value: unknown, name: string) {
  if (!Array.isArray(value) || value.length !== 1 || !value[0] || typeof value[0] !== 'object')
    throw new Error(`Invalid ${name} response.`);
  return value[0] as Record<string, unknown>;
}

export function readReservation(value: unknown): Reservation {
  const row = responseRow(value, 'calendar reservation');
  if (
    typeof row.delivery_id !== 'string' ||
    typeof row.delivery_state !== 'string' ||
    typeof row.provider_request_key !== 'string' ||
    !Number.isSafeInteger(row.delivery_revision)
  )
    throw new Error('Invalid calendar reservation fields.');
  return row as Reservation;
}

export function readClaim(value: unknown): Claim {
  const row = responseRow(value, 'calendar delivery claim');
  if (
    typeof row.provider_request_key !== 'string' ||
    !Number.isSafeInteger(row.credential_revision) ||
    !Number.isSafeInteger(row.delivery_revision)
  )
    throw new Error('Invalid calendar claim fields.');
  return row as Claim;
}

export async function claimDelivery(
  rpc: ReturnType<typeof calendarRpc>,
  input: Record<string, unknown>,
): Promise<Claim | undefined> {
  try {
    return readClaim(await rpc('calendar_claim_delivery', input));
  } catch (error) {
    if (error instanceof CalendarStorageError && error.code === 'PT429') return undefined;
    throw error;
  }
}

export function deliveryResult(result: CalendarEventResult): Stored {
  if (result.kind === 'created' || result.kind === 'existing')
    return { state: result.kind, eventId: result.eventId };
  if (result.kind === 'id-collision' || result.kind === 'invalid-input')
    return { state: 'failed', error: result.kind };
  if (result.kind === 'network' || result.kind === 'timeout' || result.kind === 'upstream')
    return { state: 'unknown', error: result.kind };
  if (result.kind === 'unauthorized' || result.kind === 'forbidden')
    return { state: 'retryable', error: result.kind };
  if (result.kind === 'throttled')
    return {
      state: 'retryable',
      error: 'throttled',
      retryAfterSeconds: result.retryAfterSeconds ?? 30,
    };
  return { state: 'failed', error: result.kind };
}

export function presentation(activityId: string, result: Stored): CalendarDeliveryResult {
  if (result.state === 'created' || result.state === 'existing')
    return { activityId, status: result.state };
  if (!('error' in result)) return { activityId, status: result.state };
  if (result.state === 'retryable') {
    const reason =
      result.error === 'unauthorized'
        ? 'reauthorize'
        : result.error === 'forbidden'
          ? 'permission'
          : 'retry-later';
    return { activityId, status: 'retryable', reason };
  }
  if (result.error === 'not-found')
    return { activityId, status: 'calendar-unavailable', reason: 'calendar-missing' };
  if (result.error === 'invalid-input')
    return { activityId, status: 'failed', reason: 'invalid-request' };
  return { activityId, status: result.state, reason: 'provider-unavailable' };
}

export async function recordDelivery(
  rpc: ReturnType<typeof calendarRpc>,
  principal: CalendarPrincipal,
  deliveryId: string,
  revision: number,
  result: Stored,
) {
  await rpc('calendar_record_delivery_result', {
    p_user_id: principal.owner,
    p_session_id: principal.sessionId,
    p_delivery_id: deliveryId,
    p_expected_delivery_revision: revision,
    p_result_state: result.state,
    p_provider_event_id: 'eventId' in result ? result.eventId : null,
    p_error_code: 'error' in result ? result.error : null,
    p_retry_after_seconds: 'retryAfterSeconds' in result ? (result.retryAfterSeconds ?? null) : null,
  });
}
