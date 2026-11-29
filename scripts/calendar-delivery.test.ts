import { expect, test } from 'bun:test';
import {
  type CalendarDeliveryDependencies,
  deliverCalendarActivities,
} from '../supabase/functions/calendar/delivery.ts';
import { deliveryIdentity } from '../supabase/functions/calendar/deliveryIdentity.ts';
import type { CalendarProviderAdapter } from '../supabase/functions/calendar/provider.ts';

const principal = {
  owner: '11111111-1111-4111-8111-111111111111',
  sessionId: '22222222-2222-4222-8222-222222222222',
};
const activity = {
  id: 's3-basics',
  kind: 'lesson' as const,
  date: '2027-03-14',
  minutes: 30,
  title: 'Amazon S3 を学ぶ',
  href: '/ja/study/qualification/saa-c03/s3-basics/',
};
const request = {
  provider: 'google' as const,
  certificationId: 'saa-c03',
  learningPlanRevision: 8,
  calendarId: 'owner',
  activities: [activity],
  mode: { kind: 'timed' as const, time: '09:00', timeZone: 'Asia/Tokyo' },
};

function dependencies(overrides: Partial<CalendarProviderAdapter> = {}) {
  const calls: { name: string; args: Record<string, unknown> }[] = [];
  const events: unknown[] = [];
  const adapter: CalendarProviderAdapter = {
    authorizationUrl: () => '',
    exchangeCode: async () => ({ kind: 'upstream' }),
    refresh: async () => ({ kind: 'upstream' }),
    verifyIdentity: async () => ({ kind: 'upstream' }),
    listCalendars: async () => ({ kind: 'ok', calendars: [{ id: 'owner', name: 'Owner' }] }),
    registerEvent: async (_token, event) => {
      events.push(event);
      return { kind: 'created', eventId: event.eventId };
    },
    ...overrides,
  };
  const rpc = async (name: string, args: Record<string, unknown>) => {
    calls.push({ name, args });
    if (name === 'calendar_reserve_delivery')
      return [
        {
          delivery_id: 'delivery',
          delivery_state: 'reserved',
          delivery_revision: 0,
          provider_request_key: args.p_provider_request_key,
        },
      ];
    if (name === 'calendar_claim_delivery')
      return [
        {
          provider_request_key: calls[0].args.p_provider_request_key,
          credential_revision: 3,
          delivery_revision: 1,
        },
      ];
    if (name === 'calendar_record_delivery_result') return 2;
    throw new Error(`Unexpected RPC ${name}`);
  };
  return {
    calls,
    events,
    dependencies: {
      rpc: rpc as CalendarDeliveryDependencies['rpc'],
      adapter,
      getAccess: async () => ({
        kind: 'ok' as const,
        accessToken: 'token',
        connection: { id: 'connection', credentialRevision: 3, revision: 1 },
      }),
    } satisfies CalendarDeliveryDependencies,
  };
}

test('delivers a canonical activity once with stable server-side key and records the provider result', async () => {
  const fixture = dependencies();
  await expect(deliverCalendarActivities(fixture.dependencies, principal, request)).resolves.toEqual([
    { activityId: 's3-basics', status: 'created' },
  ]);
  expect(fixture.calls.map(({ name }) => name)).toEqual([
    'calendar_reserve_delivery',
    'calendar_claim_delivery',
    'calendar_record_delivery_result',
  ]);
  const event = fixture.events[0] as {
    eventId: string;
    start: { dateTime: string };
    end: { dateTime: string };
  };
  expect(event.eventId).toMatch(/^[a-v0-9]{64}$/u);
  expect(event.start.dateTime).toBe('2027-03-14T00:00:00Z');
  expect(event.end.dateTime).toBe('2027-03-14T00:30:00Z');
  expect(fixture.calls[2].args).toMatchObject({
    p_result_state: 'created',
    p_provider_event_id: event.eventId,
  });
});

test('does not submit an already recorded event and keeps its identity when the plan revision changes', async () => {
  const fixture = dependencies();
  fixture.dependencies.rpc = (async (name, args) => {
    fixture.calls.push({ name, args });
    if (name === 'calendar_reserve_delivery')
      return [
        {
          delivery_id: 'delivery',
          delivery_state: 'existing',
          delivery_revision: 3,
          provider_request_key: args.p_provider_request_key,
        },
      ];
    throw new Error(`Unexpected RPC ${name}`);
  }) as CalendarDeliveryDependencies['rpc'];
  const result = await deliverCalendarActivities(fixture.dependencies, principal, {
    ...request,
    learningPlanRevision: 9,
  });
  expect(result).toEqual([{ activityId: 's3-basics', status: 'existing' }]);
  expect(fixture.calls).toHaveLength(1);
  const connection = { id: 'connection', credentialRevision: 3, revision: 1 };
  const first = await deliveryIdentity(request, connection, activity);
  const resaved = await deliveryIdentity({ ...request, learningPlanRevision: 9 }, connection, activity);
  expect(resaved).toEqual(first);
  expect(fixture.calls[0].args.p_provider_request_key).toBe(first.eventId);
});

test('marks an uncertain provider response unknown and rejects an ambiguous local time before creating a reservation', async () => {
  const fixture = dependencies({ registerEvent: async () => ({ kind: 'timeout' }) });
  await expect(deliverCalendarActivities(fixture.dependencies, principal, request)).resolves.toEqual([
    { activityId: 's3-basics', status: 'unknown', reason: 'provider-unavailable' },
  ]);
  expect(fixture.calls[2].args).toMatchObject({ p_result_state: 'unknown', p_error_code: 'timeout' });
  const dst = {
    ...request,
    mode: { kind: 'timed' as const, time: '01:30', timeZone: 'America/New_York' },
    activities: [{ ...activity, date: '2027-11-07' }],
  };
  await expect(deliverCalendarActivities(dependencies().dependencies, principal, dst)).rejects.toThrow(
    'ambiguous',
  );
});
