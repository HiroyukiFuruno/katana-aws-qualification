import { expect, test } from 'bun:test';
import { legacyFullLesson } from '../src/fundamentals/delivery/legacyFullAsset';
import { legacyQuestionLocations } from '../src/fundamentals/delivery/legacyRecordAsset';
import { createLocalizedQuestionResolver } from '../src/progress/questionCatalog';

const oldVersion = '42c78f76617e83c5c87504d02e196e5e4b59a0fa88d7cc22609d3015e15ce817';
const read = async (path: string) => Bun.file(`public/${path}`).json();
const fetchAsset = (path: RequestInfo | URL) =>
  Promise.resolve(new Response(Bun.file(`public${String(path)}`)));

async function oldReference() {
  const index = await read('fundamentals/delivery/legacy-full-index.json');
  const reference = index.assets.find(
    (item: { contentVersion: string; locale: string }) =>
      item.contentVersion === oldVersion && item.locale === 'ja',
  );
  if (!reference) throw new Error('Missing historical asset reference.');
  return { index, reference };
}

test('missing historical full delivery is undefined, but a referenced fetch failure propagates', async () => {
  await expect(
    legacyFullLesson('fundamentals.cloud-concepts', '0'.repeat(64), 'ja', fetchAsset),
  ).resolves.toBeUndefined();

  const { index, reference } = await oldReference();
  const failingFetcher = async (input: RequestInfo | URL) =>
    String(input).endsWith('/legacy-full-index.json')
      ? new Response(JSON.stringify(index))
      : new Response('unavailable', { status: 503 });
  await expect(
    legacyFullLesson('fundamentals.cloud-concepts', reference.contentVersion, 'ja', failingFetcher),
  ).rejects.toThrow('Historical full delivery is unavailable.');
});

test('a referenced body hash mismatch propagates', async () => {
  const { index, reference } = await oldReference();
  const asset = await read(`fundamentals/delivery/legacy-full/${reference.path}`);
  reference.bodyHash = '0'.repeat(64);
  const fetcher = async (input: RequestInfo | URL) =>
    String(input).endsWith('/legacy-full-index.json')
      ? new Response(JSON.stringify(index))
      : new Response(JSON.stringify(asset));
  await expect(
    legacyFullLesson('fundamentals.cloud-concepts', reference.contentVersion, 'ja', fetcher),
  ).rejects.toThrow('Historical full delivery hash mismatch.');
});

test('localized history resolution propagates a failure from the first available duplicate candidate', async () => {
  const index = await read('fundamentals/delivery/legacy-full-index.json');
  const firstLocation = legacyQuestionLocations('fund-cloud-103', 2)[0];
  if (!firstLocation) throw new Error('Missing legacy question location fixture.');
  expect(
    index.assets.some(
      (item: { contentVersion: string; unitId: string; locale: string }) =>
        item.contentVersion === firstLocation.contentVersion &&
        item.unitId === firstLocation.unitId &&
        item.locale === 'en',
    ),
  ).toBe(true);
  const failingFetcher = async (input: RequestInfo | URL) =>
    String(input).endsWith('/legacy-full-index.json')
      ? new Response(JSON.stringify(index))
      : String(input).includes('/legacy-full/')
        ? new Response('unavailable', { status: 503 })
        : new Response(Bun.file(`public${String(input)}`));
  await expect(
    createLocalizedQuestionResolver('en', failingFetcher)('fund-cloud-103', 2),
  ).rejects.toThrow('Historical full delivery is unavailable.');
});

test('old format omits top-level identity fields, while explicit locale mismatch is rejected', async () => {
  const { index, reference } = await oldReference();
  const asset = await read(`fundamentals/delivery/legacy-full/${reference.path}`);
  expect(asset.unitId).toBeUndefined();
  expect(asset.locale).toBeUndefined();
  const bytes = new TextEncoder().encode(JSON.stringify(asset));
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  reference.bodyHash = Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, '0'),
  ).join('');
  const fetcher = async (input: RequestInfo | URL) =>
    String(input).endsWith('/legacy-full-index.json')
      ? new Response(JSON.stringify(index))
      : new Response(JSON.stringify(asset));
  await expect(
    legacyFullLesson('fundamentals.cloud-concepts', reference.contentVersion, 'ja', fetcher),
  ).resolves.toBeTruthy();
  asset.locale = 'en';
  const mismatchBytes = new TextEncoder().encode(JSON.stringify(asset));
  const mismatchDigest = await crypto.subtle.digest('SHA-256', mismatchBytes);
  reference.bodyHash = Array.from(new Uint8Array(mismatchDigest), (byte) =>
    byte.toString(16).padStart(2, '0'),
  ).join('');
  await expect(
    legacyFullLesson('fundamentals.cloud-concepts', reference.contentVersion, 'ja', fetcher),
  ).rejects.toThrow('Historical full delivery identity is invalid.');
});
