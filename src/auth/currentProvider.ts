import { getStorage, getValue, removeValue, writeValue } from './currentProviderStorage';

export type AuthProviderId = 'github' | 'google' | 'microsoft' | 'facebook';
export type CurrentAuthProvider = AuthProviderId | 'unknown';

type Pending =
  | { flow: 'signin' | 'link'; provider: AuthProviderId; startedAt: number }
  | { flow: 'conflict'; startedAt: number };
type Confirmed = { sessionId: string; accountId: string; provider: AuthProviderId };

const pendingKey = 'kaq.auth.pending-provider.v1';
const confirmedKey = 'kaq.auth.current-provider.v3';
const maxAgeMs = 12 * 60 * 60 * 1000;

function isProvider(value: unknown): value is AuthProviderId {
  return value === 'github' || value === 'google' || value === 'microsoft' || value === 'facebook';
}

function readRecord(key: typeof pendingKey | typeof confirmedKey): Pending | Confirmed | undefined {
  const store = getStorage(key === pendingKey ? 'session' : 'shared');
  const value = store && getValue(store, key);
  if (!value) return undefined;
  try {
    const parsed: unknown = JSON.parse(value);
    if (!parsed || typeof parsed !== 'object') throw new Error('Invalid provider record');
    const record = parsed as Record<string, unknown>;
    const timestamp = record.startedAt;
    const validAge =
      typeof timestamp === 'number' &&
      Number.isFinite(timestamp) &&
      (key === pendingKey ? Date.now() - timestamp <= maxAgeMs : false);
    if (
      key === pendingKey &&
      (record.flow === 'signin' || record.flow === 'link') &&
      isProvider(record.provider) &&
      typeof timestamp === 'number' &&
      Number.isFinite(timestamp) &&
      validAge
    ) {
      return { flow: record.flow, provider: record.provider, startedAt: timestamp };
    }
    if (
      key === pendingKey &&
      record.flow === 'conflict' &&
      typeof timestamp === 'number' &&
      Number.isFinite(timestamp) &&
      validAge
    ) {
      return { flow: 'conflict', startedAt: timestamp };
    }
    if (
      key === confirmedKey &&
      typeof record.sessionId === 'string' &&
      record.sessionId.length > 0 &&
      typeof record.accountId === 'string' &&
      record.accountId.length > 0 &&
      isProvider(record.provider)
    ) {
      return {
        sessionId: record.sessionId,
        accountId: record.accountId,
        provider: record.provider,
      };
    }
    throw new Error('Invalid or expired provider record');
  } catch {
    removeValue(store, key);
    return undefined;
  }
}

export function rememberAuthStart(provider: string, flow: 'signin' | 'link') {
  if (!isProvider(provider)) return;
  const store = getStorage('session');
  const existing = readRecord(pendingKey);
  if (existing && 'flow' in existing) {
    writeValue(store, pendingKey, JSON.stringify({ flow: 'conflict', startedAt: Date.now() }));
    return;
  }
  writeValue(store, pendingKey, JSON.stringify({ flow, provider, startedAt: Date.now() }));
}

export function confirmSignIn(accountId: string, sessionId: string): CurrentAuthProvider {
  const pending = readRecord(pendingKey);
  removeValue(getStorage('session'), pendingKey);
  if (
    !pending ||
    !('flow' in pending) ||
    pending.flow !== 'signin' ||
    !('provider' in pending) ||
    !accountId ||
    !sessionId
  )
    return 'unknown';
  const confirmed: Confirmed = { sessionId, accountId, provider: pending.provider };
  writeValue(getStorage('shared'), confirmedKey, JSON.stringify(confirmed));
  return confirmed.provider;
}

export function sessionIdFromAccessToken(token: string): string | undefined {
  const parts = token.split('.');
  if (parts.length !== 3) return undefined;
  try {
    const encoded = parts[1].replaceAll('-', '+').replaceAll('_', '/');
    const payload = JSON.parse(
      atob(`${encoded}${'='.repeat((4 - (encoded.length % 4)) % 4)}`),
    ) as unknown;
    if (!payload || typeof payload !== 'object') return undefined;
    const sessionId = Reflect.get(payload, 'session_id');
    return typeof sessionId === 'string' && /^[0-9a-f-]{36}$/iu.test(sessionId) ? sessionId : undefined;
  } catch {
    return undefined;
  }
}

export function currentAuthProvider(accountId: string, sessionId: string): CurrentAuthProvider {
  if (!sessionId) return 'unknown';
  const record = readRecord(confirmedKey);
  if (
    !record ||
    !('sessionId' in record) ||
    record.sessionId !== sessionId ||
    record.accountId !== accountId
  )
    return 'unknown';
  return record.provider;
}

export function clearCurrentAuthProvider(sessionId?: string) {
  removeValue(getStorage('session'), pendingKey);
  if (!sessionId) return;
  const record = readRecord(confirmedKey);
  if (record && 'sessionId' in record && record.sessionId === sessionId)
    removeValue(getStorage('shared'), confirmedKey);
}

export function discardPendingAuthStart() {
  removeValue(getStorage('session'), pendingKey);
}
