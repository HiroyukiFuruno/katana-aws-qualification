/// <reference types="bun" />
import { expect, test } from 'bun:test';
import { type AuditLedger, type Evidence, type Locale, required } from './fundamentals-audit-gate-core';
import { ledger } from './fundamentals-audit-gate-fixture';
import { verifyFundamentalsAwsUrls } from './fundamentals-audit-network';

const retired = 'https://docs.aws.amazon.com/security/latest/userguide/data-protection.html';

function aliasedLedger() {
  const candidate = ledger();
  const firstId = Object.keys(candidate.entries)[0];
  if (!firstId) throw new Error('missing AWS entry');
  const entry = required(candidate.entries[firstId], 'missing AWS entry');
  for (const evidence of Object.values(entry.locales) as Evidence[]) {
    evidence.status = 'reviewed';
    evidence.awsUrl = retired;
    evidence.sourceUrls = [];
  }
  return { candidate: { ...candidate, entries: { [firstId]: entry } }, firstId };
}

test('fetches locale-specific displayed aliases instead of a retired primary URL', async () => {
  const { candidate } = aliasedLedger();
  const requested: string[] = [];
  await verifyFundamentalsAwsUrls(candidate, async (input, options) => {
    expect(options?.redirect).toBe('error');
    requested.push(String(input));
    return new Response(null, { status: 200 });
  });
  expect(new Set(requested)).toEqual(
    new Set([
      'https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/encryption-best-practices/welcome.html',
      'https://docs.aws.amazon.com/prescriptive-guidance/latest/encryption-best-practices/encryption-best-practices.html',
    ]),
  );
  expect(requested).not.toContain(retired);
});

test('resolves RFC primary aliases before strict reachability checks', async () => {
  const candidate = ledger();
  const firstId = Object.keys(candidate.entries)[0];
  if (!firstId) throw new Error('missing AWS entry');
  const entry = required(candidate.entries[firstId], 'missing AWS entry');
  for (const evidence of Object.values(entry.locales) as Evidence[]) {
    evidence.status = 'reviewed';
    evidence.awsUrl = 'https://www.rfc-editor.org/rfc/rfc768';
    evidence.sourceUrls = ['https://www.rfc-editor.org/rfc/rfc768'];
  }
  const requested: string[] = [];
  await verifyFundamentalsAwsUrls(
    { ...candidate, entries: { [firstId]: entry } },
    async (input, options) => {
      expect(options?.redirect).toBe('error');
      requested.push(String(input));
      return new Response(null, { status: 200 });
    },
  );
  expect(requested).toEqual(['https://www.rfc-editor.org/rfc/rfc768.html']);
});

test('rejects a redirect from a resolved displayed alias', async () => {
  const { candidate } = aliasedLedger();
  await expect(
    verifyFundamentalsAwsUrls(candidate, async (_input, options) => {
      expect(options?.redirect).toBe('error');
      return new Response(null, { status: 302 });
    }),
  ).rejects.toThrow('unreachable');
});

test('adds the URL while preserving DNS or timeout failures as the cause', async () => {
  const { candidate } = aliasedLedger();
  const cause = new Error('getaddrinfo ENOTFOUND docs.aws.amazon.com');
  const failure = verifyFundamentalsAwsUrls(candidate, async () => {
    throw cause;
  });
  await expect(failure).rejects.toMatchObject({
    message: expect.stringContaining('AWS URL request failed:'),
    cause,
  });
});

test('checks reviewed URLs while ignoring partial and pending locales', async () => {
  const candidate = ledger();
  const entries = Object.fromEntries(
    (Object.entries(candidate.entries) as [string, AuditLedger['entries'][string]][]).map(
      ([id, entry]) => [
        id,
        {
          ...entry,
          locales: Object.fromEntries(
            (Object.entries(entry.locales) as [Locale, Evidence][]).map(([locale, evidence]) => [
              locale,
              { ...evidence, status: 'partial' as const },
            ]),
          ) as typeof entry.locales,
        },
      ],
    ),
  ) as typeof candidate.entries;
  const firstId = Object.keys(entries)[0];
  if (!firstId) throw new Error('missing AWS entry');
  const first = required(entries[firstId], 'missing AWS entry');
  const firstLocale = required(first.locales.ja, 'missing ja evidence');
  first.locales.ja = { ...firstLocale, status: 'reviewed', sourceUrls: [] };
  candidate.entries = entries;
  const requested: string[] = [];
  await verifyFundamentalsAwsUrls(candidate, async (input) => {
    requested.push(String(input));
    return new Response(null, { status: 200 });
  });
  expect(requested.length).toBe(1);
});

test('ignores extra locale keys and reports missing required locales', async () => {
  const candidate = ledger();
  const firstId = Object.keys(candidate.entries)[0];
  if (!firstId) throw new Error('missing AWS entry');
  const entry = required(candidate.entries[firstId], 'missing AWS entry');
  Object.assign(entry.locales, {
    extra: { ...entry.locales.ja, status: 'reviewed', awsUrl: 'https://example.invalid/extra' },
  });
  const requested: string[] = [];
  await verifyFundamentalsAwsUrls({ ...candidate, entries: { [firstId]: entry } }, async (input) => {
    requested.push(String(input));
    return new Response(null, { status: 200 });
  });
  expect(requested).not.toContain('https://example.invalid/extra');
  Reflect.deleteProperty(entry.locales, 'ja');
  await expect(
    verifyFundamentalsAwsUrls({ ...candidate, entries: { [firstId]: entry } }),
  ).rejects.toThrow(`${firstId}/ja: missing evidence`);
});
