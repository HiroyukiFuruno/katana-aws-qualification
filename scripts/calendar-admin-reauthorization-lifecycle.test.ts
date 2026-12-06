import { expect, test } from 'bun:test';
import type { CalendarEnvironment } from '../supabase/functions/calendar/actions.ts';
import { calendarAction } from '../supabase/functions/calendar/actions.ts';
import type { CalendarRequest } from '../supabase/functions/calendar/request.ts';
import { createCalendarVault } from '../supabase/functions/calendar/secrets.ts';

const owner = '25859646-38d9-4889-8b21-3b1949279cce';
const other = '35859646-38d9-4889-8b21-3b1949279cce';
const principal = { owner, sessionId: owner };
const connectionId = '45859646-38d9-4889-8b21-3b1949279cce';
const adapter = {
  authorizationUrl: async ({ state }: { state: string }) =>
    `https://accounts.google.com/?state=${state}`,
  exchangeCode: async () => ({ kind: 'reauthorization-required' as const }),
  verifyIdentity: async () => ({ kind: 'invalid-id-token' as const }),
  refresh: async () => ({ accessToken: 'access', expiresIn: 60, kind: 'ok' as const }),
  listCalendars: async () => ({ kind: 'ok' as const, calendars: [{ id: 'primary', name: 'Primary' }] }),
  registerEvent: async () => ({ kind: 'created' as const, eventId: 'event-one' }),
};
const vault = await createCalendarVault('A'.repeat(43));
const sealedRefresh = await vault.seal('refresh', {
  owner,
  provider: 'google',
  purpose: 'refresh-token',
});
let reservedProviderRequestKey: unknown;
const env: CalendarEnvironment = {
  allowedOrigin: 'https://kaq.katana-projects.org',
  apiUrl: 'https://supabase.example',
  publicKey: 'public',
  serviceRoleKey: 'service',
  providers: {},
  reauthorization: { userId: owner, expiresAt: Date.now() + 60_000, adapter },
  vault,
};
const rpc = async (name: string, args: Record<string, unknown> = {}) => {
  if (name === 'calendar_read_connection')
    return [
      {
        connection_id: connectionId,
        provider: 'google',
        external_subject_hash: 'A'.repeat(43),
        refresh_token_sealed: sealedRefresh,
        credential_revision: 1,
        revision: 2,
      },
    ];
  if (name === 'calendar_read_plan_items')
    return [{ activity_id: 'mock', kind: 'mock', planned_on: '2027-01-01', minutes: 30 }];
  if (name === 'calendar_reserve_delivery') reservedProviderRequestKey = args.p_provider_request_key;
  if (name === 'calendar_reserve_delivery')
    return [
      {
        delivery_id: '55859646-38d9-4889-8b21-3b1949279cce',
        delivery_state: 'reserved',
        delivery_revision: 1,
        provider_request_key: args.p_provider_request_key,
      },
    ];
  if (name === 'calendar_claim_delivery')
    return [
      {
        provider_request_key: reservedProviderRequestKey,
        credential_revision: 1,
        delivery_revision: 1,
      },
    ];
  return [];
};
const respond = (status: number, body: object) => Response.json(body, { status });

test('owner can list calendars and deliver during reauthorization, but other users cannot', async () => {
  const calendars = await calendarAction(
    { action: 'calendars', provider: 'google' },
    principal,
    env,
    rpc,
    respond,
  );
  expect(calendars.status).toBe(200);
  expect(await calendars.json()).toMatchObject({ status: 'ready', calendars: [{ id: 'primary' }] });
  const deliveryInput = {
    action: 'deliver' as const,
    provider: 'google' as const,
    locale: 'ja' as const,
    certificationId: 'clf-c02',
    learningPlanRevision: 1,
    connection: { connectionId, revision: 2 },
    calendarId: 'primary',
    activityIds: ['mock'],
    mode: { kind: 'all-day' as const },
  } satisfies CalendarRequest;
  const deliver = await calendarAction(deliveryInput, principal, env, rpc, respond);
  expect(deliver.status).toBe(200);
  expect(await deliver.json()).toMatchObject({
    status: 'delivery-results',
    results: [{ activityId: 'mock', status: 'created' }],
  });
  const otherDeliver = await calendarAction(
    deliveryInput,
    { owner: other, sessionId: other },
    env,
    rpc,
    respond,
  );
  expect(otherDeliver.status).toBe(503);
  const otherCalendars = await calendarAction(
    { action: 'calendars', provider: 'google' },
    { owner: other, sessionId: other },
    env,
    rpc,
    respond,
  );
  expect(otherCalendars.status).toBe(503);
  const expired = await calendarAction(
    { action: 'calendars', provider: 'google' },
    principal,
    { ...env, reauthorization: { ...env.reauthorization, expiresAt: Date.now() - 1 } },
    rpc,
    respond,
  );
  expect(expired.status).toBe(503);
});
