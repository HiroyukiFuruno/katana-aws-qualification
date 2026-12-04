import { expect, test } from 'bun:test';
import { deliverCalendarActivities } from '../supabase/functions/calendar/delivery.ts';
import type {
  CalendarDeliveryDependencies,
  CalendarDeliveryRequest,
} from '../supabase/functions/calendar/deliveryTypes.ts';
import type { CalendarProviderAdapter } from '../supabase/functions/calendar/provider.ts';

const principal = {
  owner: '11111111-1111-4111-8111-111111111111',
  sessionId: '22222222-2222-4222-8222-222222222222',
};
const request = {
  provider: 'outlook',
  certificationId: 'saa-c03',
  learningPlanRevision: 1,
  connection: { connectionId: 'same-connection', revision: 1 },
  calendarId: 'owner',
  mode: { kind: 'timed', time: '09:00', timeZone: 'Asia/Tokyo' },
  activities: [
    {
      id: 's3-basics',
      title: 'Amazon S3 を学ぶ',
      href: '/ja/study/saa-c03/learn/s3-basics/slides/',
      kind: 'lesson',
      date: '2027-03-14',
      minutes: 30,
    },
  ],
} satisfies CalendarDeliveryRequest;

for (const [failure, reason] of [
  ['unauthorized', 'reauthorize'],
  ['forbidden', 'permission'],
] as const) {
  test(`an unwritten ${failure} delivery can retry with the same provider key`, async () => {
    const sent: string[] = [];
    let state = 'reserved';
    let deliveryRevision = 0;
    let credentialRevision = 1;
    let key = '';
    const adapter: CalendarProviderAdapter = {
      authorizationUrl: () => '',
      exchangeCode: async () => ({ kind: 'upstream' }),
      refresh: async () => ({ kind: 'upstream' }),
      verifyIdentity: async () => ({ kind: 'upstream' }),
      listCalendars: async () => ({ kind: 'ok', calendars: [{ id: 'owner', name: 'Owner' }] }),
      async registerEvent(_token, event) {
        sent.push(event.eventId);
        return sent.length === 1 ? { kind: failure } : { kind: 'created', eventId: event.eventId };
      },
    };
    const rpc: CalendarDeliveryDependencies['rpc'] = async (name, args) => {
      if (name === 'calendar_reserve_delivery') {
        key = String(args.p_provider_request_key);
        return [
          {
            delivery_id: 'delivery',
            delivery_state: state,
            delivery_revision: deliveryRevision,
            provider_request_key: key,
          },
        ];
      }
      if (name === 'calendar_claim_delivery') {
        return [
          {
            delivery_revision: ++deliveryRevision,
            credential_revision: credentialRevision,
            provider_request_key: key,
          },
        ];
      }
      if (name === 'calendar_record_delivery_result') {
        state = String(args.p_result_state);
        return ++deliveryRevision;
      }
      throw new Error(`Unexpected fixture call: ${name}`);
    };
    const dependencies: CalendarDeliveryDependencies = {
      rpc,
      adapter,
      getAccess: async (expected) => {
        expect(expected.revision).toBe(credentialRevision);
        return {
          kind: 'ok',
          accessToken: 'fixture-token',
          connection: {
            id: 'same-connection',
            subjectHash: 'a'.repeat(43),
            credentialRevision,
            revision: credentialRevision,
          },
        };
      },
    };
    await expect(deliverCalendarActivities(dependencies, principal, request)).resolves.toEqual([
      { activityId: 's3-basics', status: 'retryable', reason },
    ]);
    expect(state).toBe('retryable');
    credentialRevision += 1;
    const confirmedAgain = { ...request, connection: { ...request.connection, revision: 2 } };
    await expect(deliverCalendarActivities(dependencies, principal, confirmedAgain)).resolves.toEqual([
      { activityId: 's3-basics', status: 'created' },
    ]);
    expect(sent).toHaveLength(2);
    expect(sent[0]).toBe(sent[1]);
  });
}
