import type { CalendarProviderAdapter, Fetcher } from '../supabase/functions/calendar/provider.ts';
import { createCalendarVault } from '../supabase/functions/calendar/secrets.ts';

export const origin = 'https://kaq.katana-projects.org';
export const userId = '25859646-38d9-4889-8b21-3b1949279cce';
export const sessionId = '5d52336c-c482-4f24-a28e-c8304b582d00';
export const connectionId = 'dc81e479-1332-4e13-a38f-270861faac71';
const encoded = btoa(JSON.stringify({ sub: userId, session_id: sessionId })).replace(/=+$/u, '');
export const fixtureToken = `abc.${encoded}.abc`;
const vault = await createCalendarVault('A'.repeat(43));

export function request(
  body: Record<string, unknown>,
  requestOrigin = origin,
  accessToken = fixtureToken,
) {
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

export const env = {
  allowedOrigin: origin,
  apiUrl: 'https://supabase.example',
  publicKey: 'public',
  serviceRoleKey: 'service',
  vault,
  providers: { google: adapter },
};

export const forbidden: Fetcher = () => Promise.reject(new Error('Unexpected authentication call.'));
