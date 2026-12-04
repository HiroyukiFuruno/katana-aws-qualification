import { expect, test } from 'bun:test';
import { mapDeliveryBatch } from '../supabase/functions/calendar/deliveryBatch.ts';

test('limits independent provider work to four while preserving planned order', async () => {
  let active = 0;
  let peak = 0;
  const result = mapDeliveryBatch([0, 1, 2, 3, 4, 5], async (value) => {
    active += 1;
    peak = Math.max(peak, active);
    await Promise.resolve();
    active -= 1;
    return value;
  });
  await expect(result).resolves.toEqual([0, 1, 2, 3, 4, 5]);
  expect(peak).toBe(4);
});
