import { expect, test } from 'bun:test';
import {
  beginCalendarAuthorization,
  type CalendarAttempt,
  type CalendarConnectionStore,
  type CalendarStart,
  finishCalendarAuthorization,
} from '../supabase/functions/calendar/authorization';
import type { CalendarProviderAdapter } from '../supabase/functions/calendar/provider';
import { calendarDigest, createCalendarVault } from '../supabase/functions/calendar/secrets';

async function setup(refreshToken?: string) {
  const attempts = new Map<string, CalendarStart>();
  const connections: { attempt: CalendarAttempt; identityHash: string; sealedRefresh: string }[] = [];
  const exchanged: string[] = [];
  const vault = await createCalendarVault(btoa('q'.repeat(32)).replace(/=+$/u, ''));
  const store: CalendarConnectionStore = {
    async begin(attempt) {
      attempts.set(attempt.stateHash, attempt);
    },
    async take(principal, provider, stateHash) {
      const attempt = attempts.get(stateHash);
      if (
        attempt?.provider !== provider ||
        attempt.sessionId !== principal.sessionId ||
        attempt.owner !== principal.owner
      )
        return undefined;
      attempts.delete(stateHash);
      return { ...attempt, authorizationId: `fixture-${attempt.stateHash}` };
    },
    async fail() {},
    async connect(attempt, identityHash, sealedRefresh) {
      connections.push({ attempt, identityHash, sealedRefresh });
      return 'connected';
    },
  };
  const adapter: CalendarProviderAdapter = {
    authorizationUrl(input) {
      const url = new URL('https://accounts.google.com/example');
      url.search = new URLSearchParams({
        state: input.state,
        challenge: input.codeChallenge,
        nonce: input.nonce,
      }).toString();
      return url.toString();
    },
    async exchangeCode({ code, codeVerifier }) {
      exchanged.push(codeVerifier);
      return {
        kind: 'ok',
        accessToken: `test-access-${code}`,
        refreshToken,
        identityToken: 'fixture-identity',
        expiresIn: 300,
      };
    },
    async verifyIdentity(identity, nonce) {
      return identity === 'fixture-identity' && nonce.length === 43
        ? { kind: 'ok', issuer: 'https://accounts.google.com', subject: 'fixture-subject' }
        : { kind: 'invalid-id-token' };
    },
    async listCalendars() {
      return { kind: 'ok', calendars: [] };
    },
    async registerEvent() {
      return { kind: 'invalid-input' };
    },
  };
  return {
    deps: { adapter, store, provider: 'google' as const, vault },
    attempts,
    connections,
    exchanged,
  };
}
const initial = { owner: 'learner-a', sessionId: 'session-a' };

test('a calendar callback consumes the original state once and stores the identity with encrypted credentials', async () => {
  const { deps, attempts, connections, exchanged } = await setup('fixture-refresh');
  const url = new URL(await beginCalendarAuthorization(deps, initial, 'ja', false));
  const state = url.searchParams.get('state') ?? '';
  const stored = attempts.get(await calendarDigest(state));
  expect(stored?.owner).toBe(initial.owner);
  expect(stored?.sessionId).toBe(initial.sessionId);
  expect(JSON.stringify(stored)).not.toContain(state);

  await expect(
    finishCalendarAuthorization({ ...deps, provider: 'outlook' }, initial, {
      state,
      code: 'code-a',
      denied: false,
    }),
  ).resolves.toEqual({
    status: 'invalid-attempt',
  });
  await expect(
    finishCalendarAuthorization(deps, initial, { state, code: 'code-a', denied: false }),
  ).resolves.toEqual({
    status: 'connected',
    locale: 'ja',
  });
  await expect(calendarDigest(exchanged[0])).resolves.toBe(url.searchParams.get('challenge'));
  expect(connections[0].identityHash).toBe(
    await calendarDigest(JSON.stringify(['google', 'https://accounts.google.com', 'fixture-subject'])),
  );
  expect(JSON.stringify(connections[0])).not.toContain('fixture-refresh');
  await expect(
    deps.vault.open(connections[0].sealedRefresh, {
      owner: initial.owner,
      provider: deps.provider,
      purpose: 'refresh-token',
    }),
  ).resolves.toBe('fixture-refresh');
  await expect(
    finishCalendarAuthorization(deps, initial, { state, code: 'code-a', denied: false }),
  ).resolves.toEqual({
    status: 'invalid-attempt',
  });
  expect(exchanged).toHaveLength(1);
});

test('denial does not exchange a code and missing offline access requires new consent', async () => {
  const { deps, exchanged, connections } = await setup();
  const first = new URL(await beginCalendarAuthorization(deps, initial, 'ja', false));
  await expect(
    finishCalendarAuthorization(deps, initial, {
      state: first.searchParams.get('state') ?? '',
      denied: true,
    }),
  ).resolves.toEqual({
    status: 'denied',
    locale: 'ja',
  });
  expect(exchanged).toHaveLength(0);
  const second = new URL(await beginCalendarAuthorization(deps, initial, 'ja', true));
  await expect(
    finishCalendarAuthorization(deps, initial, {
      state: second.searchParams.get('state') ?? '',
      code: 'retry',
      denied: false,
    }),
  ).resolves.toEqual({
    status: 'reauthorization-required',
    locale: 'ja',
  });
  expect(connections).toEqual([]);
});
