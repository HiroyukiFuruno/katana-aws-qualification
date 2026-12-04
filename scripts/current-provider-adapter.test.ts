import { expect, mock, test } from 'bun:test';
import type { GoTrueClient, User } from '@supabase/auth-js';
import { currentAuthProvider } from '../src/auth/currentProvider';
import { SupabaseAuth } from '../src/auth/SupabaseAuth';

const user: User = {
  id: 'user-1',
  email: 'user@example.test',
  app_metadata: {},
  user_metadata: {},
  aud: 'authenticated',
  created_at: '2026-01-01T00:00:00Z',
  identities: [],
};
const token = (id: string) =>
  `header.${btoa(JSON.stringify({ session_id: id }))
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replace(/=+$/u, '')}.signature`;
const session = new Map<string, string>();
const shared = new Map<string, string>();
const browserStorage = (values: Map<string, string>) =>
  ({
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
    removeItem: (key: string) => values.delete(key),
  }) as unknown as Storage;
const installStorage = () => {
  session.clear();
  shared.clear();
  Object.defineProperty(globalThis, 'sessionStorage', {
    configurable: true,
    value: browserStorage(session),
  });
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: browserStorage(shared),
  });
};
const clearStorage = () => {
  session.clear();
  shared.clear();
  Reflect.deleteProperty(globalThis, 'sessionStorage');
  Reflect.deleteProperty(globalThis, 'localStorage');
};
const providerConfig = [
  { id: 'github', backend: 'github', name: 'GitHub', scopes: 'read:user' },
  { id: 'google', backend: 'google', name: 'Google', scopes: 'openid' },
] as const;
const createAuth = (client: GoTrueClient) =>
  new SupabaseAuth(client, providerConfig, 'https://app.example');

test('callback binds the confirmed provider to the one returned session', async () => {
  installStorage();
  const first = { user, access_token: token('00000000-0000-4000-8000-000000000001') };
  const second = { user, access_token: token('00000000-0000-4000-8000-000000000002') };
  let activeSession = first;
  const exchangeCodeForSession = mock(async () => ({ data: { user, session: first }, error: null }));
  const client = {
    getSession: mock(async () => ({ data: { session: activeSession }, error: null })),
    getUser: mock(async () => ({ data: { user }, error: null })),
    signInWithOAuth: mock(async () => ({ data: { url: 'https://oauth.example' }, error: null })),
    linkIdentity: mock(async () => ({ data: { url: 'https://oauth.example/link' }, error: null })),
    exchangeCodeForSession,
    signOut: mock(async () => ({ error: null })),
  } as unknown as GoTrueClient;
  const auth = createAuth(client);
  try {
    await auth.signIn('github', 'ja');
    await auth.completeCallback('?code=first');
    await auth.linkIdentity('google', 'ja');
    await auth.completeCallback('?code=link');
    expect(currentAuthProvider('user-1', '00000000-0000-4000-8000-000000000001')).toBe('github');
    exchangeCodeForSession.mockRejectedValueOnce(new Error('cancelled'));
    await auth.signIn('google', 'ja');
    await expect(auth.completeCallback('?code=cancel')).rejects.toThrow('cancelled');
    expect(currentAuthProvider('user-1', '00000000-0000-4000-8000-000000000001')).toBe('github');
    exchangeCodeForSession.mockResolvedValue({ data: { user, session: second }, error: null });
    await auth.signIn('google', 'ja');
    await auth.completeCallback('?code=second');
    activeSession = second;
    expect(currentAuthProvider('user-1', '00000000-0000-4000-8000-000000000001')).toBe('unknown');
    expect(currentAuthProvider('user-1', '00000000-0000-4000-8000-000000000002')).toBe('google');
    await auth.signOut();
    expect(currentAuthProvider('user-1', '00000000-0000-4000-8000-000000000002')).toBe('unknown');
  } finally {
    clearStorage();
  }
});

test('conflicting starts stay unknown when callbacks return in reverse order', async () => {
  installStorage();
  const first = { user, access_token: token('00000000-0000-4000-8000-000000000001') };
  const second = { user, access_token: token('00000000-0000-4000-8000-000000000002') };
  const responses = [
    { data: { user, session: second }, error: null },
    { data: { user, session: first }, error: null },
  ];
  const client = {
    getSession: mock(async () => ({ data: { session: first }, error: null })),
    getUser: mock(async () => ({ data: { user }, error: null })),
    signInWithOAuth: mock(async () => ({ data: { url: 'https://oauth.example' }, error: null })),
    exchangeCodeForSession: mock(async () => responses.shift() ?? { data: { user: null }, error: null }),
  } as unknown as GoTrueClient;
  const auth = createAuth(client);
  try {
    await auth.signIn('github', 'ja');
    await auth.signIn('google', 'ja');
    await auth.completeCallback('?code=second');
    await auth.completeCallback('?code=first');
    expect(currentAuthProvider('user-1', '00000000-0000-4000-8000-000000000001')).toBe('unknown');
    expect(currentAuthProvider('user-1', '00000000-0000-4000-8000-000000000002')).toBe('unknown');
  } finally {
    clearStorage();
  }
});
