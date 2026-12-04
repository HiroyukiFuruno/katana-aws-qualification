import { expect, test } from 'bun:test';
import { deliveryResult } from '../supabase/functions/calendar/deliveryStore.ts';
import {
  GoogleCalendarProvider,
  type GoogleProviderConfig,
} from '../supabase/functions/calendar/google';

const config: GoogleProviderConfig = {
  clientId: 'client',
  clientSecret: 'secret',
  redirectUri: 'https://api.kaq.example/callback',
};

function event(url = 'https://kaq.example/lesson') {
  return {
    calendarId: 'owner',
    eventId: 'abcde234',
    sourceKey: 'opaque-source',
    summary: '復習',
    url,
    start: { date: '2027-01-04' },
    end: { date: '2027-01-05' },
  };
}

test('calendar paging keeps every owner calendar and discards shared calendars', async () => {
  const calls: string[] = [];
  const adapter = new GoogleCalendarProvider(config, async (input) => {
    calls.push(String(input));
    return calls.length === 1
      ? Response.json({ items: [{ id: 'first', accessRole: 'owner' }], nextPageToken: 'next' })
      : Response.json({
          items: [
            { id: 'shared', accessRole: 'writer' },
            { id: 'second', summary: '第二', accessRole: 'owner' },
          ],
        });
  });
  expect(await adapter.listCalendars('token')).toEqual({
    kind: 'ok',
    calendars: [
      { id: 'first', name: 'first' },
      { id: 'second', name: '第二' },
    ],
  });
  expect(calls[1]).toContain('pageToken=next');
});

test('timeout, authorization, and foreign ID collisions are distinct outcomes', async () => {
  const timeout = new GoogleCalendarProvider(
    { ...config, timeoutMs: 1 },
    (_input, init) =>
      new Promise<Response>((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => reject(new DOMException('aborted', 'AbortError')));
      }),
  );
  expect(await timeout.listCalendars('token')).toEqual({ kind: 'timeout' });

  const unauthorized = new GoogleCalendarProvider(
    config,
    async () => new Response(null, { status: 401 }),
  );
  expect(await unauthorized.listCalendars('token')).toEqual({ kind: 'unauthorized' });

  const collision = new GoogleCalendarProvider(config, async (_input, init) =>
    init?.method === 'POST'
      ? Response.json({ error: { message: 'conflict' } }, { status: 409 })
      : Response.json({ id: 'abcde234', extendedProperties: { private: { kaqSourceKey: 'other' } } }),
  );
  expect(await collision.registerEvent('token', event())).toEqual({ kind: 'id-collision' });
});

test('a stalled response body is bounded and event creation remains uncertain', async () => {
  const server = Bun.serve({
    port: 0,
    fetch: () =>
      new Response(
        new ReadableStream({
          start(controller) {
            controller.enqueue(new TextEncoder().encode('{"id":'));
          },
        }),
        { status: 201, headers: { 'content-type': 'application/json' } },
      ),
  });
  try {
    const adapter = new GoogleCalendarProvider({ ...config, timeoutMs: 100 }, (_input, init) =>
      fetch(server.url, init),
    );
    const result = await adapter.registerEvent('token', event());
    expect(result.kind).toBe('upstream');
    expect(deliveryResult(result)).toEqual({ state: 'unknown', error: 'upstream' });
    const lookup = await adapter.lookupEvent('token', event());
    expect(lookup).toEqual({ kind: 'upstream' });
  } finally {
    server.stop(true);
  }
}, 3_000);

test('invalid event inputs never issue a provider request', async () => {
  let calls = 0;
  const adapter = new GoogleCalendarProvider(config, async () => {
    calls += 1;
    return Response.json({});
  });
  for (const invalid of [
    event('javascript:alert(1)'),
    { ...event(), start: { date: '2027-02-30' } },
    { ...event(), start: { dateTime: '2027-01-04T25:00', timeZone: 'Asia/Tokyo' } },
  ]) {
    expect(await adapter.registerEvent('token', invalid)).toEqual({ kind: 'invalid-input' });
  }
  expect(calls).toBe(0);
});
