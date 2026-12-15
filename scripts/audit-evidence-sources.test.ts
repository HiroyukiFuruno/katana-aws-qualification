import { expect, test } from 'bun:test';
import { verifyAuditSources } from './audit-evidence-sources';

test('completion fails when an AWS source is unavailable', async () => {
  const url = 'https://docs.aws.amazon.com/example';
  const ok = (() => Promise.resolve(new Response(null, { status: 200 }))) as typeof fetch;
  const missing = (() => Promise.resolve(new Response(null, { status: 404 }))) as typeof fetch;
  await expect(verifyAuditSources([url], ok)).resolves.toBeUndefined();
  await expect(verifyAuditSources([url], missing)).rejects.toThrow('AWS source unavailable (404)');
});

test('completion fails on an HTTP redirect instead of following it', async () => {
  const url = 'https://docs.aws.amazon.com/example';
  const redirect = (() =>
    Promise.resolve(
      new Response(null, {
        status: 301,
        headers: { location: 'https://docs.aws.amazon.com/other' },
      }),
    )) as typeof fetch;
  await expect(verifyAuditSources([url], redirect)).rejects.toThrow('AWS source unavailable (301)');
});

test('completion preserves the URL and cause when a source request throws', async () => {
  const url = 'https://docs.aws.amazon.com/example';
  const cause = new Error('socket timeout');
  const failing = (() => Promise.reject(cause)) as typeof fetch;

  try {
    await verifyAuditSources([url], failing);
    throw new Error('expected source request to fail');
  } catch (error) {
    expect(error).toBeInstanceOf(Error);
    expect(error).toMatchObject({ cause });
    expect((error as Error).message).toContain(
      `AWS source request failed (Error: socket timeout): ${url}`,
    );
  }
});
