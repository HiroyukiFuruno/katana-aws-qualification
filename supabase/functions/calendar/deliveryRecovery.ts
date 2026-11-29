import type { CalendarPrincipal } from './authorization.ts';
import type {
  CalendarAccess,
  CalendarDeliveryDependencies,
  CalendarDeliveryRequest,
  CalendarDeliveryResult,
} from './deliveryTypes.ts';
import type { CalendarEvent } from './provider.ts';

export function unavailableDeliveries(
  input: CalendarDeliveryRequest,
  status: CalendarDeliveryResult['status'],
) {
  return input.activities.map(({ id }) => ({ activityId: id, status }));
}

export async function recoverGoogleUnknown(
  dependencies: CalendarDeliveryDependencies,
  principal: CalendarPrincipal,
  delivery: { id: string; revision: number },
  access: Extract<CalendarAccess, { kind: 'ok' }>,
  event: CalendarEvent,
) {
  if (!dependencies.lookupEvent) return false;
  try {
    const found = await dependencies.lookupEvent(access.accessToken, event);
    if (found.kind !== 'existing' || found.eventId !== event.eventId) return false;
    await dependencies.rpc('calendar_resolve_unknown_delivery', {
      p_user_id: principal.owner,
      p_session_id: principal.sessionId,
      p_delivery_id: delivery.id,
      p_expected_delivery_revision: delivery.revision,
      p_expected_connection_revision: access.connection.revision,
      p_provider_request_key: event.eventId,
      p_provider_event_id: found.eventId,
    });
    return true;
  } catch {
    return false;
  }
}
