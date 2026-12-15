import { expect, test } from 'bun:test';
import { questionSourceUrls, verifyQuestionSourceOverrides } from './verify-question-source-overrides';

const direct = (() =>
  Promise.resolve(
    new Response('<link rel="canonical" href="https://docs.aws.amazon.com/specific">', {
      status: 200,
      headers: { 'content-type': 'text/html' },
    }),
  )) as typeof fetch;

test('includes global alias destinations once and excludes retired alias sources', () => {
  const urls = new Set(questionSourceUrls);
  expect(questionSourceUrls).toHaveLength(urls.size);
  expect(questionSourceUrls).toContain(
    'https://docs.aws.amazon.com/prescriptive-guidance/latest/encryption-best-practices/encryption-best-practices.html',
  );
  expect(questionSourceUrls).not.toContain(
    'https://docs.aws.amazon.com/security/latest/userguide/data-protection.html',
  );
  expect(questionSourceUrls).toContain(
    'https://docs.aws.amazon.com/privateca/latest/userguide/ca-usage-mode.html',
  );
  expect(questionSourceUrls).not.toContain(
    'https://docs.aws.amazon.com/privateca/latest/userguide/short-lived-certificates.html',
  );
});

test('default audit fetches each question and alias destination exactly once', async () => {
  const calls: string[] = [];
  const samePage = ((input: RequestInfo | URL) => {
    const url = input.toString();
    calls.push(url);
    return Promise.resolve(new Response(`<link rel="canonical" href="${url}">`, { status: 200 }));
  }) as typeof fetch;
  await expect(verifyQuestionSourceOverrides(undefined, samePage)).resolves.toEqual({
    checked: questionSourceUrls.length,
    canonicalMissing: [],
  });
  expect(calls).toEqual(questionSourceUrls);
});

test('accepts an official page whose canonical URL is the requested URL', async () => {
  await expect(
    verifyQuestionSourceOverrides(['https://docs.aws.amazon.com/specific'], direct),
  ).resolves.toEqual({ checked: 1, canonicalMissing: [] });
});

test('rejects an HTTP redirect even when a client could follow it', async () => {
  const redirect = (() =>
    Promise.resolve(
      new Response(null, {
        status: 301,
        headers: { location: 'https://docs.aws.amazon.com/guide/' },
      }),
    )) as typeof fetch;
  await expect(
    verifyQuestionSourceOverrides(['https://docs.aws.amazon.com/specific'], redirect),
  ).rejects.toThrow('AWS source unavailable (301)');
});

test('rejects a 200 guide response whose canonical URL is a different page', async () => {
  const guide = (() =>
    Promise.resolve(
      new Response('<link rel="canonical" href="https://docs.aws.amazon.com/guide/">', {
        status: 200,
        headers: { 'content-type': 'text/html' },
      }),
    )) as typeof fetch;
  await expect(
    verifyQuestionSourceOverrides(['https://docs.aws.amazon.com/specific'], guide),
  ).rejects.toThrow('canonical points to https://docs.aws.amazon.com/guide/');
});

test('rejects a later 500 response instead of fetching the URL twice', async () => {
  let calls = 0;
  const changing = (() => {
    calls += 1;
    return Promise.resolve(new Response(null, { status: calls === 1 ? 200 : 500 }));
  }) as typeof fetch;
  await expect(
    verifyQuestionSourceOverrides(['https://docs.aws.amazon.com/specific'], changing),
  ).resolves.toEqual({ checked: 1, canonicalMissing: ['https://docs.aws.amazon.com/specific'] });
  expect(calls).toBe(1);
});

test('accepts canonical attributes in href-before-rel order', async () => {
  const hrefFirst = (() =>
    Promise.resolve(
      new Response('<link href="https://docs.aws.amazon.com/specific" rel="canonical">', {
        status: 200,
      }),
    )) as typeof fetch;
  await expect(
    verifyQuestionSourceOverrides(['https://docs.aws.amazon.com/specific'], hrefFirst),
  ).resolves.toEqual({ checked: 1, canonicalMissing: [] });
});

test('resolves a relative canonical URL against the requested source', async () => {
  const relative = (() =>
    Promise.resolve(
      new Response('<link rel="canonical" href="/specific">', { status: 200 }),
    )) as typeof fetch;
  await expect(
    verifyQuestionSourceOverrides(['https://docs.aws.amazon.com/specific'], relative),
  ).resolves.toEqual({ checked: 1, canonicalMissing: [] });
});

test('rejects a relative canonical URL pointing at the guide root', async () => {
  const guide = (() =>
    Promise.resolve(
      new Response('<link rel="canonical" href="/guide/">', { status: 200 }),
    )) as typeof fetch;
  await expect(
    verifyQuestionSourceOverrides(['https://docs.aws.amazon.com/specific'], guide),
  ).rejects.toThrow('canonical points to https://docs.aws.amazon.com/guide/');
});
