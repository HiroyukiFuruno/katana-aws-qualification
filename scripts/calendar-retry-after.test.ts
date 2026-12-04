import { expect, test } from 'bun:test';
import { deliveryResult } from '../supabase/functions/calendar/deliveryStore.ts';
import { providerFailure } from '../supabase/functions/calendar/google-support.ts';
import { readRetryAfter } from '../supabase/functions/calendar/provider.ts';

test('provider throttling follows seconds and HTTP-date and treats missing headers as a short delay', () => {
  const now = Date.UTC(2027, 0, 1);
  expect(readRetryAfter(new Date(now + 1_500).toUTCString(), now)).toBe(1);
  expect(readRetryAfter('75000', now)).toBe(75000);
  expect(readRetryAfter('90000', now)).toBe(90000);
  expect(readRetryAfter('0', now)).toBe(1);
  expect(readRetryAfter('invalid', now)).toBeUndefined();
  expect(deliveryResult(providerFailure(new Response(null, { status: 429 })))).toEqual({
    state: 'retryable',
    error: 'throttled',
    retryAfterSeconds: 30,
  });
});
