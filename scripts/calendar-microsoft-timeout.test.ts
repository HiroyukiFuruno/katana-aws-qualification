import { expect, test } from 'bun:test';
import { deliveryResult } from '../supabase/functions/calendar/deliveryStore.ts';
import { request } from '../supabase/functions/calendar/microsoftHttp.ts';
import { MicrosoftGraphError } from '../supabase/functions/calendar/microsoftTypes.ts';
import { createOutlookAdapter } from '../supabase/functions/calendar/outlook.ts';

test('a stalled Microsoft request is aborted and classified as a timeout', async () => {
  const stalled = (_input: RequestInfo | URL, init?: RequestInit) =>
    new Promise<Response>((_resolve, reject) => {
      init?.signal?.addEventListener('abort', () => reject(new Error('aborted')), { once: true });
    });
  try {
    await request(stalled, 'https://graph.microsoft.com/v1.0/me/calendars', undefined, 10);
    throw new Error('expected a timeout');
  } catch (error) {
    expect(error).toBeInstanceOf(MicrosoftGraphError);
    expect(error).toMatchObject({ kind: 'timeout' });
  }
});

test('a timed-out Outlook event is retained as an uncertain delivery', async () => {
  const adapter = createOutlookAdapter(
    {
      clientId: 'client',
      clientSecret: 'secret',
      redirectUri: 'https://example.test/callback',
      audience: 'consumers',
    },
    (_input, init) =>
      new Promise<Response>((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => reject(new Error('aborted')), { once: true });
      }),
  );
  const result = await adapter.registerEvent('token', {
    calendarId: 'calendar',
    eventId: '3d790cef-7b2d-45e1-9c5e-5e5f6f2ffedf',
    sourceKey: 'source',
    summary: 'Study',
    url: 'https://kaq.katana-projects.org/ja/study/',
    start: { date: '2026-12-04' },
    end: { date: '2026-12-05' },
    timeZone: 'Asia/Tokyo',
  });
  expect(result).toEqual({ kind: 'timeout' });
  expect(deliveryResult(result)).toEqual({ state: 'unknown', error: 'timeout' });
}, 15_000);
