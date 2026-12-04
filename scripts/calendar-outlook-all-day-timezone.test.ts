import { expect, test } from 'bun:test';
import { createOutlookAdapter } from '../supabase/functions/calendar/outlook.ts';
import { calendarRequest } from '../supabase/functions/calendar/request.ts';

const config = {
  clientId: 'client-id',
  clientSecret: 'server-only-secret',
  redirectUri: 'https://kaq.katana-projects.org/calendar-authorization/outlook/',
  audience: 'organizations' as const,
};
const event = {
  calendarId: 'calendar-id',
  eventId: '3d790cef-7b2d-45e1-9c5e-5e5f6f2ffedf',
  sourceKey: 'source-key',
  summary: 'AWS の復習',
  url: 'https://kaq.katana-projects.org/ja/study/',
  start: { date: '2026-12-31' },
  end: { date: '2027-01-01' },
  timeZone: 'Asia/Tokyo',
};

test('serializes an Outlook all-day Graph fixture with the accepted destination IANA zone', async () => {
  let submitted: unknown;
  const adapter = createOutlookAdapter(config, async (_url, init) => {
    submitted = JSON.parse(String(init?.body));
    return Response.json({ id: 'graph-event-id' }, { status: 201 });
  });

  await expect(adapter.registerEvent('access-token', event)).resolves.toEqual({
    kind: 'created',
    eventId: 'graph-event-id',
  });
  expect(submitted).toMatchObject({
    isAllDay: true,
    start: { dateTime: '2026-12-31T00:00:00', timeZone: 'Asia/Tokyo' },
    end: { dateTime: '2027-01-01T00:00:00', timeZone: 'Asia/Tokyo' },
  });
});

test('requires an accepted IANA zone for an Outlook all-day delivery and keeps Google date-only', async () => {
  const deliver = (provider: 'google' | 'outlook', mode: object) =>
    calendarRequest(
      new Request('https://calendar.invalid', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          action: 'deliver',
          provider,
          locale: 'ja',
          certificationId: 'saa-c03',
          learningPlanRevision: 1,
          connection: { connectionId: 'dc81e479-1332-4e13-a38f-270861faac71', revision: 1 },
          calendarId: 'calendar-id',
          activityIds: ['s3-basics'],
          mode,
        }),
      }),
    );

  await expect(deliver('outlook', { kind: 'all-day' })).resolves.toBeUndefined();
  await expect(
    deliver('outlook', { kind: 'all-day', timeZone: 'Tokyo Standard Time' }),
  ).resolves.toBeUndefined();
  await expect(deliver('outlook', { kind: 'all-day', timeZone: 'Asia/Tokyo' })).resolves.toMatchObject({
    mode: { kind: 'all-day', timeZone: 'Asia/Tokyo' },
  });
  await expect(deliver('google', { kind: 'all-day' })).resolves.toMatchObject({
    mode: { kind: 'all-day' },
  });
  await expect(deliver('google', { kind: 'all-day', timeZone: 'Asia/Tokyo' })).resolves.toBeUndefined();
});
