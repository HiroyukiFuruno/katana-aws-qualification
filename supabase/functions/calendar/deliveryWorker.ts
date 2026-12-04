import type { CalendarPrincipal } from './authorization.ts';
import { deliveryIdentity } from './deliveryIdentity.ts';
import { recoverGoogleUnknown } from './deliveryRecovery.ts';
import {
  claimDelivery,
  deliveryResult,
  presentation,
  readReservation,
  recordDelivery,
} from './deliveryStore.ts';
import type {
  CalendarAccess,
  CalendarDeliveryDependencies,
  CalendarDeliveryRequest,
  CalendarDeliveryResult,
  CanonicalCalendarActivity,
} from './deliveryTypes.ts';
import type { CalendarEvent, CalendarEventResult } from './provider.ts';

const site = 'https://kaq.katana-projects.org';

export async function deliverCalendarActivity(
  dependencies: CalendarDeliveryDependencies,
  principal: CalendarPrincipal,
  input: CalendarDeliveryRequest,
  access: Extract<CalendarAccess, { kind: 'ok' }>,
  item: CanonicalCalendarActivity,
  timing: Pick<CalendarEvent, 'start' | 'end' | 'timeZone'>,
): Promise<CalendarDeliveryResult> {
  let claimed = false;
  let providerAttempted = false;
  try {
    const key = await deliveryIdentity(input, access.connection, item);
    const pending = readReservation(
      await dependencies.rpc('calendar_reserve_delivery', {
        p_user_id: principal.owner,
        p_session_id: principal.sessionId,
        p_connection_id: access.connection.id,
        p_expected_connection_revision: access.connection.revision,
        p_external_calendar_id: input.calendarId,
        p_certification_id: input.certificationId,
        p_activity_id: item.id,
        p_learning_plan_revision: input.learningPlanRevision,
        p_source_key_hash: key.sourceKey,
        p_provider_request_key: key.eventId,
      }),
    );
    if (pending.provider_request_key !== key.eventId) throw new Error('Calendar delivery key mismatch.');
    const event: CalendarEvent = {
      calendarId: input.calendarId,
      eventId: key.eventId,
      sourceKey: key.sourceKey,
      summary: item.title,
      url: new URL(item.href, site).href,
      ...timing,
    };
    if (pending.delivery_state === 'unknown') {
      const resolved =
        input.provider === 'google' &&
        (await recoverGoogleUnknown(
          dependencies,
          principal,
          { id: pending.delivery_id, revision: pending.delivery_revision },
          access,
          event,
        ));
      return {
        activityId: item.id,
        status: resolved ? 'existing' : 'unknown',
        ...(!resolved ? { reason: 'provider-unavailable' as const } : {}),
      };
    }
    if (pending.delivery_state === 'created' || pending.delivery_state === 'existing')
      return { activityId: item.id, status: pending.delivery_state };
    if (pending.delivery_state === 'submitting')
      return { activityId: item.id, status: 'unknown', reason: 'provider-unavailable' };
    if (pending.delivery_state !== 'reserved' && pending.delivery_state !== 'retryable')
      return { activityId: item.id, status: 'failed', reason: 'invalid-request' };
    const active = await claimDelivery(dependencies.rpc, {
      p_user_id: principal.owner,
      p_session_id: principal.sessionId,
      p_delivery_id: pending.delivery_id,
      p_expected_delivery_revision: pending.delivery_revision,
    });
    if (!active) return { activityId: item.id, status: 'retryable', reason: 'retry-later' };
    claimed = true;
    if (
      active.provider_request_key !== key.eventId ||
      active.credential_revision !== access.connection.credentialRevision
    ) {
      await recordDelivery(dependencies.rpc, principal, pending.delivery_id, active.delivery_revision, {
        state: 'retryable',
        error: 'credential_changed',
      });
      return { activityId: item.id, status: 'retryable', reason: 'reauthorize' };
    }
    let submitted: CalendarEventResult;
    providerAttempted = true;
    try {
      submitted = await dependencies.adapter.registerEvent(access.accessToken, event);
    } catch {
      submitted = { kind: 'upstream' };
    }
    const outcome = deliveryResult(submitted);
    await recordDelivery(
      dependencies.rpc,
      principal,
      pending.delivery_id,
      active.delivery_revision,
      outcome,
    );
    return presentation(item.id, outcome);
  } catch {
    return {
      activityId: item.id,
      status: claimed || providerAttempted ? 'unknown' : 'failed',
      reason: 'provider-unavailable',
    };
  }
}
