import { expect, test } from 'bun:test';
import { selectCalendarProviders } from '../src/learningPlan/calendarProviderSelection';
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

test('an unavailable restored provider does not silently select a different provider', () => {
  const google = connection('google', {
    connected: true,
    connection: { connectionId: 'g', revision: 1 },
  });
  const outlook = connection('outlook', { available: false, connected: true });
  expect(
    selectCalendarProviders([google, outlook], 'google', undefined, 'outlook').primary,
  ).toBeUndefined();
  const disconnected = connection('outlook', { available: true, connected: false });
  expect(
    selectCalendarProviders([google, disconnected], 'google', undefined, 'outlook').primary?.provider,
  ).toBe('outlook');
});
