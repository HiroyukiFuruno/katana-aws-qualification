import { expect, test } from 'bun:test';
import type { CalendarEnvironment } from '../supabase/functions/calendar/actions.ts';
import { calendarAction } from '../supabase/functions/calendar/actions.ts';
import type { CalendarPrincipal } from '../supabase/functions/calendar/authorization.ts';
import { createCalendarVault } from '../supabase/functions/calendar/secrets.ts';

const owner = '25859646-38d9-4889-8b21-3b1949279cce';
const other = '35859646-38d9-4889-8b21-3b1949279cce';
const adapter = {
  authorizationUrl: async ({ state }: { state: string }) =>
    `https://accounts.google.com/?state=${state}`,
  exchangeCode: async () => ({ kind: 'reauthorization-required' as const }),
  verifyIdentity: async () => ({ kind: 'invalid-id-token' as const }),
  refresh: async () => ({ kind: 'reauthorization-required' as const }),
  listCalendars: async () => ({ kind: 'ok' as const, calendars: [] }),
  registerEvent: async () => ({ kind: 'invalid-input' as const }),
};
const env: CalendarEnvironment = {
  allowedOrigin: 'https://kaq.katana-projects.org',
  apiUrl: 'https://supabase.example',
  publicKey: 'public',
  serviceRoleKey: 'service',
  providers: {},
  reauthorization: { userId: owner, expiresAt: Date.now() + 60_000, adapter },
  vault: await createCalendarVault('A'.repeat(43)),
};
const links = async () => [];
const disconnectedLinks = async (_name: string, args: { p_provider: string }) =>
  args.p_provider === 'google'
    ? [{ connection_id: 'connection', status: 'disconnected', revision: 2 }]
    : [];
const respond = (status: number, body: object) => Response.json(body, { status });
const availability = { action: 'availability' as const };
const principal = (ownerId: string): CalendarPrincipal => ({ owner: ownerId, sessionId: ownerId });
async function googleAvailability(response: Response) {
  const body = (await response.json()) as {
    providers: {
      provider: string;
      available: boolean;
      reauthorization?: boolean;
      retained?: object;
    }[];
  };
  return body.providers.find(({ provider }) => provider === 'google');
}

test('availability exposes disabled Google only to the active owner window', async () => {
  const ownerResult = await calendarAction(availability, principal(owner), env, links, respond);
  expect(await googleAvailability(ownerResult)).toMatchObject({
    provider: 'google',
    available: true,
    reauthorization: true,
  });
  const otherResult = await calendarAction(availability, principal(other), env, links, respond);
  expect(await googleAvailability(otherResult)).toMatchObject({ provider: 'google', available: false });
  const expiredResult = await calendarAction(
    availability,
    principal(owner),
    { ...env, reauthorization: { ...env.reauthorization, expiresAt: Date.now() - 1 } },
    links,
    respond,
  );
  expect(await googleAvailability(expiredResult)).toMatchObject({
    provider: 'google',
    available: false,
  });
  const disconnected = await calendarAction(
    availability,
    principal(owner),
    env,
    disconnectedLinks,
    respond,
  );
  expect(await googleAvailability(disconnected)).toMatchObject({
    provider: 'google',
    available: true,
    retained: { revision: 2 },
  });
});
