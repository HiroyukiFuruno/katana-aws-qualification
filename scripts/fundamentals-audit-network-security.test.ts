/// <reference types="bun" />
import { expect, test } from 'bun:test';
import { type Evidence, required } from './fundamentals-audit-gate-core';
import { ledger } from './fundamentals-audit-gate-fixture';
import { verifyFundamentalsAwsUrls } from './fundamentals-audit-network';

test('rejects non-official hosts and schemes before making a request', async () => {
  const candidate = ledger();
  const firstId = required(Object.keys(candidate.entries)[0], 'missing AWS entry');
  const entry = required(candidate.entries[firstId], 'missing AWS entry');
  const evidence = required(entry.locales.ja, 'missing ja evidence') as Evidence;
  evidence.status = 'reviewed';
  evidence.sourceUrls = ['https://evil.docs.aws.amazon.com/source'];
  const requested: string[] = [];
  await expect(
    verifyFundamentalsAwsUrls({ ...candidate, entries: { [firstId]: entry } }, async (input) => {
      requested.push(String(input));
      return new Response(null, { status: 200 });
    }),
  ).rejects.toThrow('invalid source URL');
  expect(requested).toEqual([]);
  evidence.sourceUrls = ['http://docs.aws.amazon.com/source'];
  await expect(
    verifyFundamentalsAwsUrls(
      { ...candidate, entries: { [firstId]: entry } },
      async () => new Response(null, { status: 200 }),
    ),
  ).rejects.toThrow('invalid source URL');
});
