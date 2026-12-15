import { expect, test } from 'bun:test';
import { verifyQuestionSourceOverrides } from './verify-question-source-overrides';

test('rejects a body read failure with the URL and original cause', async () => {
  const url = 'https://docs.aws.amazon.com/specific';
  const cause = new Error('body timeout');
  const response = new Response(null, { status: 200 });
  Object.defineProperty(response, 'text', { value: () => Promise.reject(cause) });
  const fetcher = (() => Promise.resolve(response)) as typeof fetch;

  try {
    await verifyQuestionSourceOverrides([url], fetcher);
    throw new Error('expected body read to fail');
  } catch (error) {
    expect(error).toBeInstanceOf(Error);
    expect(error).toMatchObject({ cause });
    expect((error as Error).message).toContain(
      `AWS source body read failed (Error: body timeout): ${url}`,
    );
  }
});

test('does not read non-HTML source bodies and marks canonical as missing', async () => {
  const url = 'https://d1.awsstatic.com/example.pdf';
  const response = new Response(null, {
    status: 200,
    headers: { 'content-type': 'application/pdf' },
  });
  let read = false;
  Object.defineProperty(response, 'text', {
    value: () => {
      read = true;
      return Promise.reject(new Error('PDF body must not be read'));
    },
  });
  const fetcher = (() => Promise.resolve(response)) as typeof fetch;

  await expect(verifyQuestionSourceOverrides([url], fetcher)).resolves.toEqual({
    checked: 1,
    canonicalMissing: [url],
  });
  expect(read).toBe(false);
});

test('rejects an HTTP redirect without reading its body', async () => {
  const response = new Response(null, { status: 302 });
  let read = false;
  Object.defineProperty(response, 'text', {
    value: () => {
      read = true;
      return Promise.reject(new Error('Redirect body must not be read'));
    },
  });
  await expect(
    verifyQuestionSourceOverrides(['https://docs.aws.amazon.com/old'], (() =>
      Promise.resolve(response)) as typeof fetch),
  ).rejects.toThrow('AWS source unavailable (302)');
  expect(read).toBe(false);
});

test('reads each HTML body before fetching the next URL', async () => {
  const firstUrl = 'https://docs.aws.amazon.com/first';
  const secondUrl = 'https://docs.aws.amazon.com/second';
  const order: string[] = [];
  const response = (url: string) => {
    const result = new Response(`<link rel="canonical" href="${url}">`, { status: 200 });
    Object.defineProperty(result, 'text', {
      value: () => {
        order.push(`body:${url}`);
        return Promise.resolve(`<link rel="canonical" href="${url}">`);
      },
    });
    return result;
  };
  const fetcher = ((input: RequestInfo | URL) => {
    const url = input.toString();
    order.push(`fetch:${url}`);
    return Promise.resolve(response(url));
  }) as typeof fetch;

  await expect(verifyQuestionSourceOverrides([firstUrl, secondUrl], fetcher)).resolves.toEqual({
    checked: 2,
    canonicalMissing: [],
  });
  expect(order).toEqual([
    `fetch:${firstUrl}`,
    `body:${firstUrl}`,
    `fetch:${secondUrl}`,
    `body:${secondUrl}`,
  ]);
});
