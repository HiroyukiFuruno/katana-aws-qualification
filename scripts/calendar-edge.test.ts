import { expect, test } from 'bun:test';
import { readCanonicalActivities } from '../supabase/functions/calendar/canonicalDelivery.ts';
import { handleCalendar } from '../supabase/functions/calendar/handler.ts';
import type { CalendarProviderAdapter, Fetcher } from '../supabase/functions/calendar/provider.ts';
import { createCalendarVault } from '../supabase/functions/calendar/secrets.ts';
import { calendarRpc } from '../supabase/functions/calendar/server.ts';

const origin = 'https://kaq.katana-projects.org';
const userId = '25859646-38d9-4889-8b21-3b1949279cce';
const sessionId = '5d52336c-c482-4f24-a28e-c8304b582d00';
const connectionId = 'dc81e479-1332-4e13-a38f-270861faac71';
const encoded = btoa(JSON.stringify({ sub: userId, session_id: sessionId })).replace(/=+$/u, '');
const fixtureToken = `abc.${encoded}.abc`;
const vault = await createCalendarVault('A'.repeat(43));

function request(body: Record<string, unknown>, requestOrigin = origin, accessToken = fixtureToken) {
  return new Request('https://calendar-edge.example/functions/v1/calendar', {
    method: 'POST',
    headers: {
      Origin: requestOrigin,
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });
}

const adapter: CalendarProviderAdapter = {
  authorizationUrl: ({ state }) => `https://accounts.google.com/?state=${state}`,
  exchangeCode: async () => ({ kind: 'reauthorization-required' }),
  verifyIdentity: async () => ({ kind: 'invalid-id-token' }),
  refresh: async () => ({ kind: 'ok', accessToken: 'provider-secret', expiresIn: 3600 }),
  listCalendars: async () => ({ kind: 'ok', calendars: [] }),
  registerEvent: async () => ({ kind: 'upstream' }),
};

const env = {
  allowedOrigin: origin,
  apiUrl: 'https://supabase.example',
  publicKey: 'public',
  serviceRoleKey: 'service',
  vault,
  providers: { google: adapter },
};

const forbidden: Fetcher = () => Promise.reject(new Error('Unexpected authentication call.'));

test('calendar Edge declines wrong origins, absent credentials and out-of-bound callback payloads', async () => {
  const unrelated = await handleCalendar(
    request({ action: 'availability' }, 'https://other.example'),
    env,
    forbidden,
  );
  expect(unrelated.status).toBe(403);
  expect(unrelated.headers.get('access-control-allow-origin')).toBeNull();
  expect(
    (await handleCalendar(request({ action: 'availability' }, origin, ''), env, forbidden)).status,
  ).toBe(401);
  expect(
    (
      await handleCalendar(
        request({
          action: 'complete',
          provider: 'google',
          state: '',
          denied: false,
          code: 'a'.repeat(8192),
        }),
        env,
        forbidden,
      )
    ).status,
  ).toBe(400);
});

test('availability exposes neither storage credentials nor capability for unconfigured providers', async () => {
  const seen: string[] = [];
  const fetcher: Fetcher = async (input, options) => {
    const path = new URL(String(input)).pathname;
    seen.push(path);
    if (path === '/auth/v1/user') {
      expect(new Headers(options?.headers).get('authorization')).toBe(`Bearer ${fixtureToken}`);
      return Response.json({ id: userId });
    }
    expect(path).toBe('/rest/v1/rpc/calendar_read_connection');
    expect(new Headers(options?.headers).get('authorization')).toBe('Bearer service');
    expect(JSON.parse(String(options?.body))).toEqual({
      p_user_id: userId,
      p_session_id: sessionId,
      p_provider: 'google',
    });
    return Response.json([
      {
        id: connectionId,
        provider: 'google',
        refresh_token_sealed: 'opaque',
        credential_revision: 1,
        revision: 0,
      },
    ]);
  };
  const response = await handleCalendar(request({ action: 'availability' }), env, fetcher);
  expect(response.status).toBe(200);
  expect(response.headers.get('cache-control')).toBe('no-store');
  expect(await response.json()).toEqual({
    providers: [
      {
        provider: 'google',
        available: true,
        connected: true,
        connection: { connectionId, revision: 0 },
      },
      { provider: 'outlook', available: false, connected: false },
    ],
  });
  expect(seen).toEqual(['/auth/v1/user', '/rest/v1/rpc/calendar_read_connection']);
});

test('successful void storage operations do not turn the HTTP 204 response into a service error', async () => {
  const rpc = calendarRpc(env, async () => new Response(null, { status: 204 }));
  expect(await rpc('calendar_fail_authorization', {})).toBeNull();
});

test('delivery uses canonical titles, links and date order after a plan item is rescheduled', async () => {
  const rpc = calendarRpc(env, async () =>
    Response.json([
      { activity_id: 'cloud-concepts', kind: 'lesson', planned_on: '2027-01-06', minutes: 15 },
      { activity_id: 'mock', kind: 'mock', planned_on: '2027-01-05', minutes: 30 },
    ]),
  );
  const items = await readCanonicalActivities(
    rpc,
    { owner: userId, sessionId },
    {
      locale: 'ja',
      certificationId: 'clf-c02',
      learningPlanRevision: 1,
      activityIds: ['cloud-concepts', 'mock'],
    },
  );
  expect(items?.map(({ id }) => id)).toEqual(['mock', 'cloud-concepts']);
  expect(items?.[1]?.href).toBe('/ja/study/clf-c02/learn/cloud-concepts/slides/');
});
