import { expect, test } from 'bun:test';
import { GoogleCalendarProvider } from '../supabase/functions/calendar/google';

const config = {
  clientId: 'calendar-client',
  clientSecret: 'calendar-secret',
  redirectUri: 'https://api.kaq.example/calendar/google/callback',
};

function provider(responses: Response[]) {
  const calls: { url: string; init?: RequestInit }[] = [];
  const adapter = new GoogleCalendarProvider(config, async (input, init) => {
    calls.push({ url: String(input), init });
    const response = responses.shift();
    if (!response) throw new Error('Unexpected provider request');
    return response;
  });
  return { adapter, calls };
}

test('code exchange and refresh return tokens only to the server caller', async () => {
  const { adapter, calls } = provider([
    Response.json({
      access_token: 'access',
      refresh_token: 'refresh',
      id_token: 'received-id-token',
      expires_in: 3600,
    }),
    Response.json({ access_token: 'next-access', expires_in: 1800 }),
  ]);
  expect(await adapter.exchangeCode({ code: 'one-time-code', codeVerifier: 'verifier' })).toEqual({
    kind: 'ok',
    accessToken: 'access',
    refreshToken: 'refresh',
    identityToken: 'received-id-token',
    expiresIn: 3600,
  });
  expect(await adapter.refresh('refresh')).toEqual({
    kind: 'ok',
    accessToken: 'next-access',
    refreshToken: undefined,
    expiresIn: 1800,
  });
  expect(calls.map(({ url }) => url)).toEqual([
    'https://oauth2.googleapis.com/token',
    'https://oauth2.googleapis.com/token',
  ]);
  expect(calls[0].init?.body).toBe(
    'client_id=calendar-client&client_secret=calendar-secret&code=one-time-code&code_verifier=verifier&grant_type=authorization_code&redirect_uri=https%3A%2F%2Fapi.kaq.example%2Fcalendar%2Fgoogle%2Fcallback',
  );
  expect(calls[1].init?.body).toBe(
    'client_id=calendar-client&client_secret=calendar-secret&refresh_token=refresh&grant_type=refresh_token',
  );
});

test('invalid_grant becomes reauthorization-required without exposing token response', async () => {
  const { adapter } = provider([Response.json({ error: 'invalid_grant' }, { status: 400 })]);
  expect(await adapter.refresh('expired')).toEqual({ kind: 'reauthorization-required' });
});
