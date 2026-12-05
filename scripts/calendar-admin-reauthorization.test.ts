import { expect, test } from 'bun:test';
import { calendarAction } from '../supabase/functions/calendar/actions.ts';
import { calendarEnvironment } from '../supabase/functions/calendar/configuration.ts';
import type { CalendarProviderAdapter } from '../supabase/functions/calendar/provider.ts';
import { createCalendarVault } from '../supabase/functions/calendar/secrets.ts';
import { CalendarStorageError } from '../supabase/functions/calendar/server.ts';

const owner = '25859646-38d9-4889-8b21-3b1949279cce';
const other = '35859646-38d9-4889-8b21-3b1949279cce';
const adapter: CalendarProviderAdapter = {
  authorizationUrl: async ({ state }) => `https://accounts.google.com/?state=${state}`,
  exchangeCode: async () => ({ kind: 'reauthorization-required' }),
  verifyIdentity: async () => ({ kind: 'invalid-id-token' }),
  refresh: async () => ({ kind: 'reauthorization-required' }),
  listCalendars: async () => ({ kind: 'ok', calendars: [] }),
  registerEvent: async () => ({ kind: 'invalid-input' }),
};
const env = {
  allowedOrigin: 'https://kaq.katana-projects.org',
  apiUrl: 'https://supabase.example',
  publicKey: 'public',
  serviceRoleKey: 'service',
  providers: {},
  reauthorization: { userId: owner, expiresAt: Date.now() + 60_000, adapter },
  vault: await createCalendarVault('A'.repeat(43)),
};
const rpc = async () => null;
const respond = (status: number, body: object) => Response.json(body, { status });
const start = {
  action: 'start' as const,
  provider: 'google' as const,
  locale: 'ja' as const,
  forceConsent: true,
};

test('management reauthorization is available only to the allowlisted owner during its short window', async () => {
  const allowed = await calendarAction(start, { owner, sessionId: owner }, env, rpc, respond);
  expect(allowed.status).toBe(200);
  const denied = await calendarAction(start, { owner: other, sessionId: other }, env, rpc, respond);
  expect(denied.status).toBe(503);
  const expired = await calendarAction(
    start,
    { owner, sessionId: owner },
    { ...env, reauthorization: { ...env.reauthorization, expiresAt: Date.now() - 1 } },
    rpc,
    respond,
  );
  expect(expired.status).toBe(503);
});

test('disabled public Google capability stays hidden and the management window is capped', async () => {
  const values: Record<string, string> = {
    SUPABASE_URL: 'https://supabase.example',
    SUPABASE_ANON_KEY: 'public',
    SUPABASE_SERVICE_ROLE_KEY: 'service',
    KAQ_CALENDAR_ENCRYPTION_KEY: 'A'.repeat(43),
    KAQ_CALENDAR_GOOGLE_ENABLED: 'false',
    KAQ_CALENDAR_GOOGLE_CLIENT_ID: 'client',
    KAQ_CALENDAR_GOOGLE_CLIENT_SECRET: 'secret',
    KAQ_CALENDAR_GOOGLE_REAUTH_USER_ID: owner,
    KAQ_CALENDAR_GOOGLE_REAUTH_UNTIL: new Date(Date.now() + 60_000).toISOString(),
  };
  const env = await calendarEnvironment((name) => values[name]);
  expect(env?.providers.google).toBeUndefined();
  expect(env?.reauthorization?.userId).toBe(owner);
  values.KAQ_CALENDAR_GOOGLE_REAUTH_UNTIL = new Date(Date.now() + 11 * 60_000).toISOString();
  expect((await calendarEnvironment((name) => values[name]))?.reauthorization).toBeUndefined();
});

test('reauthorization completion requires the initiating session and consumes state once', async () => {
  let begin: Record<string, unknown> | undefined;
  let consumed = false;
  let exchangeCount = 0;
  const reauthAdapter = {
    ...adapter,
    exchangeCode: async () => {
      exchangeCount += 1;
      return { kind: 'reauthorization-required' as const };
    },
  };
  const reauthEnv = { ...env, reauthorization: { ...env.reauthorization, adapter: reauthAdapter } };
  const rpc = async (name: string, args: Record<string, unknown>) => {
    if (name === 'calendar_begin_authorization') {
      begin = args;
      return null;
    }
    if (name === 'calendar_consume_authorization') {
      if (consumed || args.p_initiating_session_id !== owner || args.p_user_id !== owner)
        throw new CalendarStorageError('42501');
      consumed = true;
      return [
        {
          authorization_id: '45859646-38d9-4889-8b21-3b1949279cce',
          user_id: owner,
          locale: 'ja',
          pkce_verifier_sealed: begin?.p_pkce_verifier_sealed,
          nonce_sealed: begin?.p_nonce_sealed,
        },
      ];
    }
    return null;
  };
  const started = await calendarAction(start, { owner, sessionId: owner }, reauthEnv, rpc, respond);
  expect(started.status).toBe(200);
  const url = (await started.json()) as { url: string };
  const state = new URL(url.url).searchParams.get('state');
  expect(state).toMatch(/^[A-Za-z0-9_-]{43}$/u);
  if (!state) throw new Error('Missing authorization state.');
  const complete = {
    action: 'complete' as const,
    provider: 'google' as const,
    state,
    denied: false,
    code: 'authorization-code',
  };
  const wrongSession = await calendarAction(
    complete,
    { owner, sessionId: other },
    reauthEnv,
    rpc,
    respond,
  );
  expect(await wrongSession.json()).toEqual({ status: 'invalid-attempt' });
  const recovered = await calendarAction(complete, { owner, sessionId: owner }, reauthEnv, rpc, respond);
  expect(await recovered.json()).toMatchObject({ status: 'reauthorization-required', locale: 'ja' });
  const replay = await calendarAction(complete, { owner, sessionId: owner }, reauthEnv, rpc, respond);
  expect(await replay.json()).toEqual({ status: 'invalid-attempt' });
  expect(exchangeCount).toBe(1);
});
