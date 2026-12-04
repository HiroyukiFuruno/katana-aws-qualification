import { expect, test } from 'bun:test';
import {
  readLastCalendarProvider,
  selectCalendarProviders,
} from '../src/learningPlan/calendarProviderSelection';
import type { DestinationAvailability } from '../src/learningPlan/connectedCalendarResponse';

const connection = (
  provider: 'google' | 'outlook',
  overrides: Partial<DestinationAvailability> = {},
) => ({
  provider,
  available: true,
  connected: false,
  ...overrides,
});

test('login provider selects only its supported calendar when it is available', () => {
  const result = selectCalendarProviders([connection('google'), connection('outlook')], 'google');
  expect(result.primary?.provider).toBe('google');
  expect(result.alternatives).toEqual([]);
});

test('unknown, GitHub, and Facebook login keep both unconnected calendars equal', () => {
  for (const loginProvider of [undefined, 'github', 'facebook'] as const) {
    const result = selectCalendarProviders([connection('google'), connection('outlook')], loginProvider);
    expect(result.primary).toBeUndefined();
    expect(result.alternatives.map(({ provider }) => provider)).toEqual(['google', 'outlook']);
  }
});

test('one existing connection is primary, while two existing connections stay selectable equally', () => {
  const one = selectCalendarProviders([
    connection('google', { connected: true, connection: { connectionId: 'g', revision: 1 } }),
    connection('outlook'),
  ]);
  expect(one.primary?.provider).toBe('google');
  expect(one.alternatives.map(({ provider }) => provider)).toEqual(['outlook']);

  const two = selectCalendarProviders([
    connection('google', { connected: true, connection: { connectionId: 'g', revision: 1 } }),
    connection('outlook', { connected: true, connection: { connectionId: 'o', revision: 1 } }),
  ]);
  expect(two.primary).toBeUndefined();
  expect(two.alternatives.map(({ provider }) => provider)).toEqual(['google', 'outlook']);
});

test('a different existing connection stays selectable beneath the login provider', () => {
  const result = selectCalendarProviders(
    [
      connection('google', { connected: true, connection: { connectionId: 'g', revision: 1 } }),
      connection('outlook'),
    ],
    'outlook',
  );
  expect(result.primary?.provider).toBe('outlook');
  expect(result.alternatives.map(({ provider }) => provider)).toEqual(['google']);
  expect(result.manageable.map(({ provider }) => provider)).toEqual(['google']);
});

test('a non-matching connected provider is selectable while unconnected providers stay hidden', () => {
  const result = selectCalendarProviders(
    [
      connection('google'),
      connection('outlook', { connected: true, connection: { connectionId: 'o', revision: 1 } }),
    ],
    'google',
  );
  expect(result.primary?.provider).toBe('google');
  expect(result.alternatives.map(({ provider }) => provider)).toEqual(['outlook']);
  expect(result.manageable.map(({ provider }) => provider)).toEqual(['outlook']);
});

test('retained-only and unavailable connections remain manageable without appearing connected', () => {
  const result = selectCalendarProviders([
    connection('google', {
      available: false,
      retained: { connectionId: 'g', revision: 2 },
    }),
    connection('outlook'),
  ]);
  expect(result.primary).toBeUndefined();
  expect(result.alternatives.map(({ provider }) => provider)).toEqual(['outlook']);
  expect(
    result.manageable.map(({ provider, connected, retained }) => ({ provider, connected, retained })),
  ).toEqual([{ provider: 'google', connected: false, retained: { connectionId: 'g', revision: 2 } }]);
});

test('an unavailable login provider does not promote an unavailable connection', () => {
  const result = selectCalendarProviders(
    [
      connection('google', {
        available: false,
        connected: true,
        connection: { connectionId: 'g', revision: 1 },
      }),
      connection('outlook'),
    ],
    'google',
  );
  expect(result.primary).toBeUndefined();
  expect(result.alternatives).toEqual([]);
  expect(result.manageable.map(({ provider }) => provider)).toEqual(['google']);
});

test('last successful connected provider is primary only when still available', () => {
  const providers = [
    connection('google', { connected: true, connection: { connectionId: 'g', revision: 1 } }),
    connection('outlook', { connected: true, connection: { connectionId: 'o', revision: 1 } }),
  ];
  expect(selectCalendarProviders(providers, undefined, 'outlook').primary?.provider).toBe('outlook');
  expect(selectCalendarProviders(providers, undefined, 'google').primary?.provider).toBe('google');
  expect(
    selectCalendarProviders(
      providers.map((entry) => (entry.provider === 'outlook' ? { ...entry, available: false } : entry)),
      undefined,
      'outlook',
    ).primary?.provider,
  ).toBe('google');
  const store = new Map<string, string>();
  expect(readLastCalendarProvider(store, 'member-1')).toBeUndefined();
});

test('restored provider takes precedence over login provider after OAuth return', () => {
  const result = selectCalendarProviders(
    [
      connection('google', { connected: true, connection: { connectionId: 'g', revision: 1 } }),
      connection('outlook', { connected: true, connection: { connectionId: 'o', revision: 1 } }),
    ],
    'google',
    undefined,
    'outlook',
  );
  expect(result.primary?.provider).toBe('outlook');
  expect(result.alternatives.map(({ provider }) => provider)).toEqual(['google']);
});
