import { expect, test } from 'bun:test';
import { handleCalendar } from '../supabase/functions/calendar/handler.ts';
import type { Fetcher } from '../supabase/functions/calendar/provider.ts';
import { connectionId, env, forbidden, request, userId } from './calendar-edge-test-fixtures';

test('requires the confirmed connection and refuses stale confirmation before contacting the provider', async () => {
  const delivery = {
    action: 'deliver',
    provider: 'google',
    locale: 'ja',
    certificationId: 'clf-c02',
    learningPlanRevision: 1,
    calendarId: 'shared-calendar',
    activityIds: ['cloud-concepts'],
    mode: { kind: 'all-day' },
  };
  expect((await handleCalendar(request(delivery), env, forbidden)).status).toBe(400);
  const seen: string[] = [];
  let refreshCalls = 0;
  const scopedEnv = {
    ...env,
    providers: {
      google: {
        ...env.providers.google,
        refresh: async (token: string) => {
          refreshCalls += 1;
          return env.providers.google.refresh(token);
        },
      },
    },
  };
  const fetcher: Fetcher = async (input) => {
    const path = new URL(String(input)).pathname;
    seen.push(path);
    if (path === '/auth/v1/user') return Response.json({ id: userId });
    if (path === '/rest/v1/rpc/calendar_read_plan_items') {
      return Response.json([
        { activity_id: 'cloud-concepts', kind: 'lesson', planned_on: '2027-01-06', minutes: 15 },
      ]);
    }
    expect(path).toBe('/rest/v1/rpc/calendar_read_connection');
    return Response.json([
      {
        connection_id: connectionId,
        provider: 'google',
        external_subject_hash: 'b'.repeat(43),
        refresh_token_sealed: 'unused',
        credential_revision: 6,
        revision: 4,
      },
    ]);
  };
  const response = await handleCalendar(
    request({ ...delivery, connection: { connectionId, revision: 2 } }),
    scopedEnv,
    fetcher,
  );
  expect(response.status).toBe(409);
  expect(await response.json()).toEqual({ status: 'stale-connection' });
  expect(seen).toEqual([
    '/auth/v1/user',
    '/rest/v1/rpc/calendar_read_plan_items',
    '/rest/v1/rpc/calendar_read_connection',
  ]);
  expect(refreshCalls).toBe(0);
});
