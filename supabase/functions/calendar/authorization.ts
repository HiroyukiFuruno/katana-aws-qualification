import type { CalendarProviderAdapter } from './provider.ts';
import { calendarDigest, type createCalendarVault, newCalendarAuthorization } from './secrets.ts';

export type CalendarProvider = 'google' | 'outlook';
export type CalendarPrincipal = { owner: string; sessionId: string };
export type CalendarStart = CalendarPrincipal & {
  provider: CalendarProvider;
  stateHash: string;
  sealedVerifier: string;
  sealedNonce: string;
  locale: string;
};
export type CalendarAttempt = Omit<CalendarStart, 'stateHash'> & { authorizationId: string };
type ConnectionStatus = 'connected' | 'different-account' | 'stale-attempt';
type Failure =
  | 'consent_denied'
  | 'code_exchange_failed'
  | 'identity_verification_failed'
  | 'invalid_callback';
export type CalendarConnectionStore = {
  begin(attempt: CalendarStart): Promise<void>;
  take(
    principal: CalendarPrincipal,
    provider: CalendarProvider,
    stateHash: string,
  ): Promise<CalendarAttempt | undefined>;
  fail(attempt: CalendarAttempt, failure: Failure): Promise<void>;
  connect(
    attempt: CalendarAttempt,
    identityHash: string,
    sealedRefresh: string,
  ): Promise<ConnectionStatus>;
};

type Vault = Awaited<ReturnType<typeof createCalendarVault>>;
type Dependencies = {
  provider: CalendarProvider;
  adapter: CalendarProviderAdapter;
  store: CalendarConnectionStore;
  vault: Vault;
};
type AuthorizationResult = {
  status:
    | ConnectionStatus
    | 'invalid-attempt'
    | 'denied'
    | 'reauthorization-required'
    | 'provider-error';
  locale?: string;
};

export async function beginCalendarAuthorization(
  { provider, adapter, store, vault }: Dependencies,
  principal: CalendarPrincipal,
  locale: string,
  forceConsent: boolean,
) {
  const { state, stateHash, verifier, challenge, nonce } = await newCalendarAuthorization();
  const scope = { owner: principal.owner, provider };
  const [sealedVerifier, sealedNonce, url] = await Promise.all([
    vault.seal(verifier, { ...scope, purpose: 'pkce-verifier' }),
    vault.seal(nonce, { ...scope, purpose: 'oidc-nonce' }),
    adapter.authorizationUrl({ state, nonce, codeChallenge: challenge, forceConsent }),
  ]);
  await store.begin({ ...principal, provider, stateHash, sealedVerifier, sealedNonce, locale });
  return url;
}

export async function finishCalendarAuthorization(
  { provider, adapter, store, vault }: Dependencies,
  principal: CalendarPrincipal,
  callback: { state: string; code?: string; denied: boolean },
): Promise<AuthorizationResult> {
  if (!/^[A-Za-z0-9_-]{43}$/u.test(callback.state)) return { status: 'invalid-attempt' };
  // 認可を開始した会員・セッションだけがコード交換へ進める。
  const attempt = await store.take(principal, provider, await calendarDigest(callback.state));
  if (
    !attempt ||
    attempt.provider !== provider ||
    attempt.owner !== principal.owner ||
    attempt.sessionId !== principal.sessionId
  )
    return { status: 'invalid-attempt' };

  const { owner, locale, sealedVerifier, sealedNonce } = attempt;
  const terminal = async (
    status: AuthorizationResult['status'],
    reason: Failure,
  ): Promise<AuthorizationResult> => {
    await store.fail(attempt, reason);
    return { status, locale };
  };
  if (callback.denied) return terminal('denied', 'consent_denied');
  if (!callback.code || callback.code.length > 4096)
    return terminal('invalid-attempt', 'invalid_callback');

  const scope = { owner, provider };
  try {
    const [codeVerifier, nonce] = await Promise.all([
      vault.open(sealedVerifier, { ...scope, purpose: 'pkce-verifier' }),
      vault.open(sealedNonce, { ...scope, purpose: 'oidc-nonce' }),
    ]);
    const token = await adapter.exchangeCode({ code: callback.code, codeVerifier });
    if (token.kind === 'reauthorization-required' || (token.kind === 'ok' && !token.refreshToken))
      return terminal('reauthorization-required', 'code_exchange_failed');
    if (token.kind !== 'ok' || !token.identityToken || !token.refreshToken)
      return terminal('provider-error', 'code_exchange_failed');

    const verified = await adapter.verifyIdentity(token.identityToken, nonce);
    if (verified.kind !== 'ok') return terminal('provider-error', 'identity_verification_failed');
    const identityHash = await calendarDigest(
      JSON.stringify([provider, verified.issuer, verified.subject]),
    );
    const sealedRefresh = await vault.seal(token.refreshToken, { ...scope, purpose: 'refresh-token' });
    const status = await store.connect(attempt, identityHash, sealedRefresh);
    return status === 'connected' ? { status, locale } : terminal(status, 'invalid_callback');
  } catch {
    return terminal('provider-error', 'invalid_callback');
  }
}
