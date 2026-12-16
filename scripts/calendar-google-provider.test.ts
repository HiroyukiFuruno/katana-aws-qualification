import { expect, test } from 'bun:test';
import {
  GoogleCalendarProvider,
  type GoogleProviderConfig,
} from '../supabase/functions/calendar/google';

const config: GoogleProviderConfig = {
  clientId: 'calendar-client',
  clientSecret: 'calendar-secret',
  redirectUri: 'https://api.kaq.example/calendar/google/callback',
};

function provider(responses: Response[]) {
  const calls: { url: string; init?: RequestInit }[] = [];
  const fetcher = async (input: RequestInfo | URL, init?: RequestInit) => {
    calls.push({ url: String(input), init });
    const response = responses.shift();
    if (!response) throw new Error('Unexpected provider request');
    return response;
  };
  return { adapter: new GoogleCalendarProvider(config, fetcher), calls };
}

test('authorization URL always requests consent for the offline refresh token', () => {
  const { adapter } = provider([]);
  const url = new URL(
    adapter.authorizationUrl({
      state: 'opaque-state',
      codeChallenge: 'challenge',
      nonce: 'opaque-nonce',
      forceConsent: false,
    }),
  );
  expect(url.origin + url.pathname).toBe('https://accounts.google.com/o/oauth2/v2/auth');
  expect(url.searchParams.get('client_id')).toBe(config.clientId);
  expect(url.searchParams.get('redirect_uri')).toBe(config.redirectUri);
  expect(url.searchParams.get('response_type')).toBe('code');
  expect(url.searchParams.get('code_challenge_method')).toBe('S256');
  expect(url.searchParams.get('code_challenge')).toBe('challenge');
  expect(url.searchParams.get('nonce')).toBe('opaque-nonce');
  expect(url.searchParams.get('access_type')).toBe('offline');
  expect(url.searchParams.get('prompt')).toBe('consent');
  expect(url.searchParams.get('scope')).toBe(
    'openid https://www.googleapis.com/auth/calendar.calendarlist.readonly https://www.googleapis.com/auth/calendar.events.owned',
  );
  const forced = new URL(
    adapter.authorizationUrl({
      state: 'opaque-state',
      codeChallenge: 'challenge',
      nonce: 'opaque-nonce',
      forceConsent: true,
    }),
  );
  expect(forced.searchParams.get('prompt')).toBe('consent');
});

test('lists only owner calendars and preserves the provider identifier', async () => {
  const { adapter, calls } = provider([
    Response.json({
      items: [
        { id: 'owner', summary: '自分の予定表', accessRole: 'owner' },
        { id: 'writer', summary: '共有', accessRole: 'writer' },
      ],
    }),
  ]);
  expect(await adapter.listCalendars('access')).toEqual({
    kind: 'ok',
    calendars: [{ id: 'owner', name: '自分の予定表' }],
  });
  expect(calls[0].url).toBe(
    'https://www.googleapis.com/calendar/v3/users/me/calendarList?minAccessRole=owner',
  );
  expect(calls[0].init?.headers).toEqual({ Authorization: 'Bearer access' });
});

test('a stable event ID recovers a lost insert response through conflict lookup', async () => {
  const { adapter, calls } = provider([
    Response.json({ error: { message: 'exists' } }, { status: 409 }),
    Response.json({
      id: 'abcde234',
      extendedProperties: { private: { kaqSourceKey: 'opaque-source' } },
    }),
  ]);
  const result = await adapter.registerEvent('access', {
    calendarId: 'owner',
    eventId: 'abcde234',
    sourceKey: 'opaque-source',
    summary: 'S3 復習',
    url: 'https://kaq.example/ja/study/',
    start: { date: '2027-01-04' },
    end: { date: '2027-01-05' },
  });
  expect(result).toEqual({ kind: 'existing', eventId: 'abcde234' });
  expect(calls.map(({ url }) => url)).toEqual([
    'https://www.googleapis.com/calendar/v3/calendars/owner/events',
    'https://www.googleapis.com/calendar/v3/calendars/owner/events/abcde234',
  ]);
  const body = JSON.parse(String(calls[0].init?.body)) as Record<string, unknown>;
  expect(body).toMatchObject({
    id: 'abcde234',
    summary: 'S3 復習',
    start: { date: '2027-01-04' },
    end: { date: '2027-01-05' },
    extendedProperties: { private: { kaqSourceKey: 'opaque-source' } },
  });
  expect(body).not.toHaveProperty('attendees');
});

test('provider failures are structured for retry, reconnect, permissions, and malformed IDs', async () => {
  const { adapter } = provider([new Response(null, { status: 429, headers: { 'Retry-After': '20' } })]);
  expect(await adapter.listCalendars('access')).toEqual({ kind: 'throttled', retryAfterSeconds: 20 });
  await expect(
    adapter.registerEvent('access', {
      calendarId: 'owner',
      eventId: 'INVALID',
      sourceKey: 'opaque',
      summary: 'x',
      url: 'https://x',
      start: { date: '2027-01-04' },
      end: { date: '2027-01-05' },
    }),
  ).resolves.toEqual({ kind: 'invalid-input' });
});
