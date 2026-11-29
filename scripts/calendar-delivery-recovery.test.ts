import { expect, test } from 'bun:test';
import {
  type CalendarDeliveryDependencies,
  deliverCalendarActivities,
} from '../supabase/functions/calendar/delivery.ts';
import { claimDelivery } from '../supabase/functions/calendar/deliveryStore.ts';
import type { CalendarProviderAdapter } from '../supabase/functions/calendar/provider.ts';
import { CalendarStorageError } from '../supabase/functions/calendar/server.ts';

const principal = {
  owner: '11111111-1111-4111-8111-111111111111',
  sessionId: '22222222-2222-4222-8222-222222222222',
};
const request = {
  provider: 'google' as const,
  certificationId: 'saa-c03',
  learningPlanRevision: 8,
  connection: { connectionId: 'connection', revision: 1 },
  calendarId: 'owner',
  activities: [
    {
      id: 's3-basics',
      kind: 'lesson' as const,
      date: '2027-03-14',
      minutes: 30,
      title: 'Amazon S3 を学ぶ',
      href: '/ja/study/qualification/saa-c03/s3-basics/',
    },
  ],
  mode: { kind: 'all-day' as const },
};

function adapter(result: 'timeout' | 'throttled' | 'unexpected'): CalendarProviderAdapter {
  return {
    authorizationUrl: () => '',
    exchangeCode: async () => ({ kind: 'upstream' }),
    refresh: async () => ({ kind: 'upstream' }),
    verifyIdentity: async () => ({ kind: 'upstream' }),
    listCalendars: async () => ({ kind: 'ok', calendars: [{ id: 'owner', name: 'Owner' }] }),
    registerEvent: async (_access, event) =>
      result === 'throttled'
        ? { kind: 'throttled', retryAfterSeconds: 120 }
        : result === 'timeout'
          ? { kind: 'timeout' }
          : { kind: 'created', eventId: event.eventId },
  };
}

function setup(state: string, provider = adapter('unexpected')) {
  const calls: { name: string; args: Record<string, unknown> }[] = [];
  const dependencies: CalendarDeliveryDependencies = {
    adapter: provider,
    getAccess: async () => ({
      kind: 'ok',
      accessToken: 'token',
      connection: { id: 'connection', subjectHash: 'a'.repeat(43), credentialRevision: 3, revision: 1 },
    }),
    rpc: (async (name, args) => {
      calls.push({ name, args });
      if (name === 'calendar_reserve_delivery')
        return [
          {
            delivery_id: 'delivery',
            delivery_state: state,
            delivery_revision: 5,
            provider_request_key: args.p_provider_request_key,
          },
        ];
      if (name === 'calendar_claim_delivery')
        return [
          {
            provider_request_key: calls[0].args.p_provider_request_key,
            credential_revision: 3,
            delivery_revision: 6,
          },
        ];
      if (name === 'calendar_record_delivery_result' || name === 'calendar_resolve_unknown_delivery')
        return 7;
      throw new Error(`Unexpected RPC ${name}`);
    }) as CalendarDeliveryDependencies['rpc'],
  };
  return { calls, dependencies };
}

test('resolves a Google unknown result by a keyed lookup without another insert', async () => {
  const fixture = setup('unknown');
  fixture.dependencies.lookupEvent = async (_access, event) => ({
    kind: 'existing',
    eventId: event.eventId,
  });
  await expect(deliverCalendarActivities(fixture.dependencies, principal, request)).resolves.toEqual([
    { activityId: 's3-basics', status: 'existing' },
  ]);
  expect(fixture.calls.map(({ name }) => name)).toEqual([
    'calendar_reserve_delivery',
    'calendar_resolve_unknown_delivery',
  ]);
  expect(fixture.calls[1].args).toMatchObject({
    p_expected_delivery_revision: 5,
    p_expected_connection_revision: 1,
  });
});

test('persists Retry-After for an explicit retryable result', async () => {
  const fixture = setup('reserved', adapter('throttled'));
  await expect(deliverCalendarActivities(fixture.dependencies, principal, request)).resolves.toEqual([
    { activityId: 's3-basics', status: 'retryable', reason: 'retry-later' },
  ]);
  expect(fixture.calls[2].args).toMatchObject({
    p_result_state: 'retryable',
    p_error_code: 'throttled',
    p_retry_after_seconds: 120,
  });
});

test('does not call a provider before the persisted Retry-After time', async () => {
  const rpc = (async () => {
    throw new CalendarStorageError('PT429');
  }) as CalendarDeliveryDependencies['rpc'];
  await expect(claimDelivery(rpc, { p_delivery_id: 'delivery' })).resolves.toBeUndefined();
});

test('retains an unknown result when persistence fails after the provider accepted an item', async () => {
  const fixture = setup('reserved');
  fixture.dependencies.rpc = (async (name, args) => {
    fixture.calls.push({ name, args });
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
          provider_request_key: fixture.calls[0].args.p_provider_request_key,
          credential_revision: 3,
          delivery_revision: 1,
        },
      ];
    throw new Error('result persistence unavailable');
  }) as CalendarDeliveryDependencies['rpc'];
  await expect(deliverCalendarActivities(fixture.dependencies, principal, request)).resolves.toEqual([
    { activityId: 's3-basics', status: 'unknown', reason: 'provider-unavailable' },
  ]);
});
