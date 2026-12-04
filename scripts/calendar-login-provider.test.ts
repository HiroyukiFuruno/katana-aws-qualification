import { expect, test } from 'bun:test';
import { calendarProviderFor } from '../src/learningPlan/useCalendarLoginProvider';

test('maps only calendar-capable login providers', () => {
  expect(calendarProviderFor('google')).toBe('google');
  expect(calendarProviderFor('microsoft')).toBe('outlook');
  expect(calendarProviderFor('github')).toBe('unknown');
  expect(calendarProviderFor('facebook')).toBe('unknown');
  expect(calendarProviderFor('unknown')).toBe('unknown');
});
