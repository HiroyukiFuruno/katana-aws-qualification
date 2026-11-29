import { expect, test } from 'bun:test';
import { readCanonicalActivities } from '../supabase/functions/calendar/canonicalDelivery.ts';
import { handleCalendar } from '../supabase/functions/calendar/handler.ts';
import type { Fetcher } from '../supabase/functions/calendar/provider.ts';
import { calendarRpc } from '../supabase/functions/calendar/server.ts';
import {
  connectionId,
  env,
  fixtureToken,
  forbidden,
  origin,
  request,
  sessionId,
  userId,
} from './calendar-edge-test-fixtures';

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
    expect(path).toBe('/rest/v1/rpc/calendar_read_link');
    expect(new Headers(options?.headers).get('authorization')).toBe('Bearer service');
    const data = JSON.parse(String(options?.body));
    expect(data.p_user_id).toBe(userId);
    expect(data.p_session_id).toBe(sessionId);
    return Response.json(
      data.p_provider === 'google'
        ? [{ connection_id: connectionId, status: 'active', revision: 0 }]
        : [],
    );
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
  expect(seen).toEqual([
    '/auth/v1/user',
    '/rest/v1/rpc/calendar_read_link',
    '/rest/v1/rpc/calendar_read_link',
  ]);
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
