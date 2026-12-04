import { afterEach, beforeEach, expect, test } from 'bun:test';
import {
  clearCurrentAuthProvider,
  confirmSignIn,
  currentAuthProvider,
  discardPendingAuthStart,
  rememberAuthStart,
  sessionIdFromAccessToken,
} from '../src/auth/currentProvider';

const session = new Map<string, string>();
const shared = new Map<string, string>();
const storage = (values: Map<string, string>) =>
  ({
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
    removeItem: (key: string) => values.delete(key),
  }) as unknown as Storage;

beforeEach(() => {
  session.clear();
  shared.clear();
  Object.defineProperty(globalThis, 'sessionStorage', { configurable: true, value: storage(session) });
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: storage(shared) });
});
afterEach(() => {
  session.clear();
  shared.clear();
  Reflect.deleteProperty(globalThis, 'sessionStorage');
  Reflect.deleteProperty(globalThis, 'localStorage');
});

test('stores one confirmed provider and requires the same account and session', () => {
  rememberAuthStart('google', 'signin');
  expect(confirmSignIn('account-a', 'session-a')).toBe('google');
  expect(currentAuthProvider('account-a', 'session-a')).toBe('google');
  expect(currentAuthProvider('account-a', 'session-b')).toBe('unknown');
  expect(currentAuthProvider('account-b', 'session-a')).toBe('unknown');
  expect([...shared.keys()]).toEqual(['kaq.auth.current-provider.v3']);
});

test('replaces the confirmed record when a different session signs in', () => {
  rememberAuthStart('github', 'signin');
  expect(confirmSignIn('account-a', 'session-a')).toBe('github');
  rememberAuthStart('google', 'signin');
  expect(confirmSignIn('account-a', 'session-b')).toBe('google');
  expect(currentAuthProvider('account-a', 'session-a')).toBe('unknown');
  expect(currentAuthProvider('account-a', 'session-b')).toBe('google');
});

test('linking does not overwrite the current provider', () => {
  rememberAuthStart('github', 'signin');
  expect(confirmSignIn('account-a', 'session-a')).toBe('github');
  rememberAuthStart('google', 'link');
  expect(confirmSignIn('account-a', 'session-a')).toBe('unknown');
  expect(currentAuthProvider('account-a', 'session-a')).toBe('github');
});

test('conflicting starts become unknown in either callback order', () => {
  rememberAuthStart('google', 'signin');
  rememberAuthStart('microsoft', 'signin');
  expect(confirmSignIn('account-a', 'session-a')).toBe('unknown');
  expect(currentAuthProvider('account-a', 'session-a')).toBe('unknown');
  rememberAuthStart('google', 'signin');
  rememberAuthStart('microsoft', 'signin');
  expect(confirmSignIn('account-a', 'session-b')).toBe('unknown');
  expect(currentAuthProvider('account-a', 'session-b')).toBe('unknown');
});

test('cancellation clears pending without changing confirmed provider', () => {
  rememberAuthStart('github', 'signin');
  expect(confirmSignIn('account-a', 'session-a')).toBe('github');
  rememberAuthStart('google', 'signin');
  discardPendingAuthStart();
  expect(currentAuthProvider('account-a', 'session-a')).toBe('github');
});

test('logout removes only a matching current session record', () => {
  rememberAuthStart('google', 'signin');
  expect(confirmSignIn('account-a', 'session-a')).toBe('google');
  clearCurrentAuthProvider('session-b');
  expect(currentAuthProvider('account-a', 'session-a')).toBe('google');
  clearCurrentAuthProvider('session-a');
  expect(currentAuthProvider('account-a', 'session-a')).toBe('unknown');
});

test('invalid records and undecodable tokens become unknown', () => {
  shared.set('kaq.auth.current-provider.v3', '{bad');
  expect(currentAuthProvider('account-a', 'session-a')).toBe('unknown');
  expect(sessionIdFromAccessToken('not-a-jwt')).toBeUndefined();
});
