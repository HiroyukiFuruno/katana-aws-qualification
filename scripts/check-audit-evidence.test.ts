import { expect, test } from 'bun:test';
import { parseAuditEvidenceOptions, runAuditEvidence } from './check-audit-evidence';

test('allows reviewed-source verification while pending entries remain', () => {
  expect(parseAuditEvidenceOptions(['--verify-reviewed-sources'])).toEqual({
    requireComplete: false,
    verifyReviewedSources: true,
  });
});

test('retains the complete-ledger contract alongside reviewed-source verification', () => {
  expect(parseAuditEvidenceOptions(['--require-complete', '--verify-reviewed-sources'])).toEqual({
    requireComplete: true,
    verifyReviewedSources: true,
  });
});

test('rejects unknown audit evidence options', () => {
  expect(() => parseAuditEvidenceOptions(['--verify-all-sources'])).toThrow('Usage:');
});

test('verifies reviewed sources even when the ledger still has pending entries', async () => {
  const calls: string[][] = [];
  const { result, exitCode } = await runAuditEvidence(
    process.cwd(),
    'docs/reviews/20261215-scs-c03-audit-ledger.json',
    { requireComplete: false, verifyReviewedSources: true },
    async (urls) => {
      calls.push(urls);
    },
  );
  expect(result.pending).toBeGreaterThan(0);
  expect(exitCode).toBeUndefined();
  expect(calls).toHaveLength(1);
  expect(calls[0]).toHaveLength(77);
});

test('propagates reviewed-source verification failures from the entry path', async () => {
  await expect(
    runAuditEvidence(
      process.cwd(),
      'docs/reviews/20261215-scs-c03-audit-ledger.json',
      { requireComplete: false, verifyReviewedSources: true },
      async () => {
        throw new Error('source verification failed');
      },
    ),
  ).rejects.toThrow('source verification failed');
});

test('keeps require-complete pending behavior without source verification', async () => {
  let calls = 0;
  const { result, exitCode } = await runAuditEvidence(
    process.cwd(),
    'docs/reviews/20261215-scs-c03-audit-ledger.json',
    { requireComplete: true, verifyReviewedSources: false },
    async () => {
      calls += 1;
    },
  );
  expect(result.pending).toBeGreaterThan(0);
  expect(exitCode).toBe(1);
  expect(calls).toBe(0);
});
