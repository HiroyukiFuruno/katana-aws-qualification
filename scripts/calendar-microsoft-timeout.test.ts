import { expect, test } from 'bun:test';
import { createServer } from 'node:net';
import { deliveryResult } from '../supabase/functions/calendar/deliveryStore.ts';
import { request } from '../supabase/functions/calendar/microsoftHttp.ts';
import { MicrosoftGraphError } from '../supabase/functions/calendar/microsoftTypes.ts';
import { createOutlookAdapter } from '../supabase/functions/calendar/outlook.ts';

const outlookConfig = {
  clientId: 'client',
  clientSecret: 'secret',
  redirectUri: 'https://example.test/callback',
  audience: 'consumers' as const,
};

const outlookEvent = {
  calendarId: 'calendar',
  eventId: '3d790cef-7b2d-45e1-9c5e-5e5f6f2ffedf',
  sourceKey: 'source',
  summary: 'Study',
  url: 'https://kaq.katana-projects.org/ja/study/',
  start: { date: '2026-12-04' },
  end: { date: '2026-12-05' },
  timeZone: 'Asia/Tokyo',
};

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
    outlookConfig,
    (_input, init) =>
      new Promise<Response>((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => reject(new Error('aborted')), { once: true });
      }),
  );
  const result = await adapter.registerEvent('token', outlookEvent);
  expect(result).toEqual({ kind: 'timeout' });
  expect(deliveryResult(result)).toEqual({ state: 'unknown', error: 'timeout' });
}, 15_000);

test('a response body cut after HTTP 201 is retained as an uncertain delivery', async () => {
  const server = createServer((socket) => {
    const headers =
      'HTTP/1.1 201 Created\r\n' +
      'Content-Type: application/json\r\n' +
      'Content-Length: 20\r\n' +
      'Connection: close\r\n\r\n';
    socket.write(`${headers}{"id":`, () => socket.destroy());
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  if (!address || typeof address === 'string') throw new Error('test server did not bind a port');
  try {
    let responseStatus: number | undefined;
    const adapter = createOutlookAdapter(outlookConfig, async (_input, init) => {
      const response = await fetch(`http://127.0.0.1:${address.port}`, init);
      responseStatus = response.status;
      return response;
    });
    const result = await adapter.registerEvent('token', outlookEvent);
    expect(responseStatus).toBe(201);
    expect(result).toEqual({ kind: 'upstream' });
    expect(deliveryResult(result)).toEqual({ state: 'unknown', error: 'upstream' });
  } finally {
    await new Promise<void>((resolve, reject) =>
      server.close((error) => (error ? reject(error) : resolve())),
    );
  }
}, 3_000);

test('invalid Outlook event input remains invalid instead of uncertain', async () => {
  let calls = 0;
  const adapter = createOutlookAdapter(outlookConfig, async () => {
    calls += 1;
    return Response.json({ id: 'event-id' }, { status: 201 });
  });
  expect(await adapter.registerEvent('token', { ...outlookEvent, eventId: 'not-a-uuid' })).toEqual({
    kind: 'invalid-input',
  });
  expect(await adapter.registerEvent('token', { ...outlookEvent, calendarId: '' })).toEqual({
    kind: 'invalid-input',
  });
  expect(calls).toBe(0);
});

test('retries the same Outlook event with the same Graph transactionId', async () => {
  const transactionIds: string[] = [];
  const server = Bun.serve({
    port: 0,
    async fetch(request) {
      const body = (await request.json()) as { transactionId?: unknown };
      if (typeof body.transactionId === 'string') transactionIds.push(body.transactionId);
      return Response.json({ id: `graph-event-${transactionIds.length}` }, { status: 201 });
    },
  });
  try {
    const adapter = createOutlookAdapter(outlookConfig, (_input, init) => fetch(server.url, init));
    await expect(adapter.registerEvent('token', outlookEvent)).resolves.toEqual({
      kind: 'created',
      eventId: 'graph-event-1',
    });
    await expect(adapter.registerEvent('token', outlookEvent)).resolves.toEqual({
      kind: 'created',
      eventId: 'graph-event-2',
    });
    expect(transactionIds).toEqual([outlookEvent.eventId, outlookEvent.eventId]);
  } finally {
    server.stop(true);
  }
});
