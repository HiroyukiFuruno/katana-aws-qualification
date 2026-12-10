import { expect, mock, test } from 'bun:test';
import { createProgressApi } from '../src/progress/api';

const configuration = { url: 'https://learning.example', key: 'public-key' };

test('learning event selection keeps source metadata for guest import verification', async () => {
  const original = globalThis.fetch;
  globalThis.fetch = mock(async (input: URL) => {
    expect(input.searchParams.get('select')).toBe('*');
    expect(input.searchParams.get('event_id')).toBe('in.(a)');
    return new Response(JSON.stringify([{ event_id: 'a', learning_context: {} }]), {
      headers: { 'Content-Range': '0-0/1' },
    });
  }) as typeof fetch;
  try {
    const api = createProgressApi(
      configuration,
      async () => 'token',
      () => true,
    );
    expect(await api.select('learning_events', { event_id: 'in.(a)' })).toEqual([
      { event_id: 'a', learning_context: {} },
    ]);
  } finally {
    globalThis.fetch = original;
  }
});
