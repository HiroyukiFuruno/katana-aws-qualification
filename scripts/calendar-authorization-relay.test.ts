import { expect, test } from 'bun:test';
import {
  calendarAuthorizationLocaleKey,
  callbackPayload,
  completeResponse,
  planDestination,
  providerFromDocument,
  rememberAuthorizationLocale,
  rememberedAuthorizationLocale,
} from '../src/calendarAuthorization/relayContract';

test('callback payload is fixed to the static provider and excludes unrelated provider errors', () => {
  expect(providerFromDocument('google')).toBe('google');
  expect(providerFromDocument('outlook')).toBe('outlook');
  expect(providerFromDocument('microsoft')).toBeUndefined();
  expect(callbackPayload('?state=state&code=code&provider=outlook', 'google')).toEqual({
    action: 'complete',
    provider: 'google',
    state: 'state',
    code: 'code',
    denied: false,
  });
  expect(callbackPayload('?state=state&error=access_denied', 'outlook')).toEqual({
    action: 'complete',
    provider: 'outlook',
    state: 'state',
    denied: true,
  });
});

test('only allowlisted status and locale can form a token-free plan redirect', () => {
  expect(completeResponse({ status: 'connected', locale: 'ja' })).toEqual({
    status: 'connected',
    locale: 'ja',
  });
  expect(completeResponse({ status: 'connected', locale: 'invalid' })).toEqual({
    status: 'connected',
    locale: 'en',
  });
  expect(completeResponse({ status: 'invalid-attempt' }, 'ja')).toEqual({
    status: 'invalid-attempt',
    locale: 'ja',
  });
  expect(completeResponse({ status: 'unexpected', locale: 'ja' })).toBeUndefined();
  expect(planDestination('ja', 'denied')).toBe('/ja/dashboard/plan/#calendar-denied');
  expect(planDestination('en', 'connected')).toBe('/dashboard/plan/#calendar-connected');
  expect(planDestination('ja', 'reauthorization-required', 'google')).toBe(
    '/ja/dashboard/plan/#calendar-reauthorization-required-google',
  );
  expect(planDestination('en', 'reauthorization-required', 'outlook')).toBe(
    '/dashboard/plan/#calendar-reauthorization-required-outlook',
  );
  expect(planDestination('en', 'reauthorization-required')).toBe(
    '/dashboard/plan/#calendar-reauthorization-required',
  );
});

test('locale fallback reads only the dedicated allowlisted session key', () => {
  const values = new Map<string, string>();
  const storage = {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
  };
  expect(rememberedAuthorizationLocale(storage)).toBe('en');
  rememberAuthorizationLocale(storage, 'zh-TW');
  expect(values.get(calendarAuthorizationLocaleKey)).toBe('zh-TW');
  expect(rememberedAuthorizationLocale(storage)).toBe('zh-TW');
  values.set(calendarAuthorizationLocaleKey, 'https://invalid.example');
  expect(rememberedAuthorizationLocale(storage)).toBe('en');
});
