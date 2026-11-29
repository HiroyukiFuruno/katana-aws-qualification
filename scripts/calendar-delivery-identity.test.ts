import { expect, test } from 'bun:test';
import { deliveryIdentity } from '../supabase/functions/calendar/deliveryIdentity.ts';

const item = { kind: 'lesson' as const, id: 's3-basics' };
const destination = { calendarId: 'shared', certificationId: 'saa-c03', learningPlanRevision: 7 };
const connection = { id: 'connection', subjectHash: 'a'.repeat(43), credentialRevision: 3, revision: 1 };

for (const provider of ['google', 'outlook'] as const) {
  test(`${provider} retains event identity across plan save and same-account reauthorization`, async () => {
    const initial = { ...destination, provider };
    const oldKey = await deliveryIdentity(initial, connection, item);
    const resaved = { ...initial, learningPlanRevision: 8 };
    const reauthorized = { ...connection, credentialRevision: 7, revision: 5 };
    expect(await deliveryIdentity(resaved, reauthorized, item)).toEqual(oldKey);

    const switched = { ...reauthorized, subjectHash: 'b'.repeat(43) };
    const newKey = await deliveryIdentity(resaved, switched, item);
    expect(newKey.sourceKey).not.toBe(oldKey.sourceKey);
    expect(newKey.eventId).not.toBe(oldKey.eventId);
  });
}
