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
