import { expect, mock, test } from 'bun:test';
import type { GoTrueClient } from '@supabase/auth-js';
import { callbackFailureKind } from '../src/auth/callbackFailure';
import { configuredProviders } from '../src/auth/config';
import { SupabaseAuth } from '../src/auth/SupabaseAuth';

test('Google uses the common provider registry and basic profile scopes only', () => {
  const google = configuredProviders({ google: true }).find((provider) => provider.id === 'google');
  expect(google).toEqual({
    id: 'google',
    backend: 'google',
    name: 'Google',
    scopes: 'openid profile email',
  });
});

test('Google configuration is independent of GitHub and absent flags stay disabled', () => {
  expect(configuredProviders({ github: false, google: true }).map((provider) => provider.id)).toEqual([
    'google',
  ]);
  expect(configuredProviders({ github: true, google: true }).map((provider) => provider.id)).toEqual([
    'github',
    'google',
  ]);
  expect(configuredProviders({ google: false })).toEqual([]);
});

test('Microsoft uses Azure without mail or storage scopes and stays independently disabled', () => {
  const microsoft = configuredProviders({ microsoft: true }).find(
    (provider) => provider.id === 'microsoft',
  );
  expect(microsoft).toEqual({
    id: 'microsoft',
    backend: 'azure',
    name: 'Microsoft',
    scopes: 'openid profile email',
  });
  expect(configuredProviders({ github: true, microsoft: true }).map((provider) => provider.id)).toEqual([
    'github',
    'microsoft',
  ]);
  expect(configuredProviders({ microsoft: false })).toEqual([]);
});

test('only supported providers are returned even when a retired flag is present', () => {
  const flags = { github: true, facebook: true };
  expect(configuredProviders(flags).map((provider) => provider.id)).toEqual(['github']);
});

test('GitHub sign-in and linking send the registered backend and scopes to the SDK', async () => {
  const signInWithOAuth = mock(async () => ({
    data: { url: 'https://example.test/signin' },
    error: null,
  }));
  const linkIdentity = mock(async () => ({ data: { url: 'https://example.test/link' }, error: null }));
  const client = {
    signInWithOAuth,
    linkIdentity,
    getSession: async () => ({ data: { session: {} }, error: null }),
    getUser: async () => ({
      data: { user: { id: 'user', aud: 'authenticated', app_metadata: {}, user_metadata: {} } },
      error: null,
    }),
  } as unknown as GoTrueClient;
  const auth = new SupabaseAuth(client, configuredProviders({ github: true }), 'https://app.example');
  const options = {
    provider: 'github',
    options: {
      scopes: 'read:user user:email',
      redirectTo: 'https://app.example/ja/auth/callback/',
      skipBrowserRedirect: true,
    },
  };
  await auth.signIn('github', 'ja');
  await auth.linkIdentity('github', 'ja');
  expect(signInWithOAuth).toHaveBeenCalledWith(options);
  expect(linkIdentity).toHaveBeenCalledWith(options);
});

test('a provider missing-email failure remains a safe generic callback failure', () => {
  expect(
    callbackFailureKind(null, '?error=server_error&error_description=provider%20email%20missing'),
  ).toBe('unknown');
});
