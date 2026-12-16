import { expect, test } from 'bun:test';
import { GET } from '../api/aws-announcements';
import { awsAnnouncementPageSize } from '../src/announcements/awsSource';

const item = (index: number) => ({
  item: {
    additionalFields: {
      headline: `Announcement ${index}`,
      headlineUrl: `/about-aws/whats-new/2026/12/${String(index).padStart(2, '0')}/announcement-${index}/`,
      postDateTime: `2026-12-${String(Math.min(index, 28)).padStart(2, '0')}T00:00:00Z`,
    },
  },
});

async function requestPage(page: number, totalHits: number) {
  const originalFetch = globalThis.fetch;
  const requests: URL[] = [];
  globalThis.fetch = (async (input) => {
    requests.push(new URL(input instanceof Request ? input.url : String(input)));
    return Response.json({
      items: Array.from({ length: page === 0 ? awsAnnouncementPageSize : 1 }, (_, index) =>
        item(index + 1),
      ),
      metadata: { totalHits },
    });
  }) as typeof fetch;
  try {
    const response = await GET(
      new Request(`https://kaq.example/api/aws-announcements?page=${page}&year=2026`),
    );
    return { payload: await response.json(), requests };
  } finally {
    globalThis.fetch = originalFetch;
  }
}

test('requests 25 AWS announcements and reports a next page at the boundary', async () => {
  const { payload, requests } = await requestPage(0, 26);
  expect(requests).toHaveLength(1);
  expect(requests[0]?.searchParams.get('size')).toBe('25');
  expect(requests[0]?.searchParams.get('page')).toBe('0');
  expect(requests[0]?.searchParams.get('tags.id')).toBe('whats-new-v2#year#2026');
  expect(payload.entries).toHaveLength(25);
  expect(payload.hasNext).toBe(true);
});

test('reports no next page when the final AWS page is shorter than 25', async () => {
  const { payload, requests } = await requestPage(1, 26);
  expect(requests[0]?.searchParams.get('size')).toBe('25');
  expect(requests[0]?.searchParams.get('page')).toBe('1');
  expect(payload.entries).toHaveLength(1);
  expect(payload.hasNext).toBe(false);
});
