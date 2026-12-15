import { expect, test } from 'bun:test';
import { rmSync } from 'node:fs';
import { createAuditEvidenceFixture, writeAuditEvidenceLedger } from './audit-evidence-test-fixture';
import { parseAuditEvidenceOptions, runAuditEvidence } from './check-audit-evidence';

function makeFixture() {
  const fixture = createAuditEvidenceFixture({
    prefix: 'kaq-check-audit-',
    content: JSON.stringify([
      { id: 'reviewed', revision: 1, correct: ['D'] },
      { id: 'pending', revision: 1, correct: ['A'] },
    ]),
    reviewedId: 'reviewed',
    revision: 1,
    answer: 'D',
  });
  return {
    ...fixture,
    ledgerPath: writeAuditEvidenceLedger(fixture, [
      { id: 'reviewed', status: 'reviewed', evidence: 'evidence.md' },
      { id: 'pending', status: 'pending' },
    ]),
  };
}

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
  const fixture = makeFixture();
  try {
    const calls: string[][] = [];
    const { result, exitCode } = await runAuditEvidence(
      fixture.root,
      fixture.ledgerPath,
      { requireComplete: false, verifyReviewedSources: true },
      async (urls) => {
        calls.push(urls);
      },
    );
    expect(result.pending).toBe(1);
    expect(exitCode).toBeUndefined();
    expect(calls).toEqual([[fixture.sourceUrl]]);
  } finally {
    rmSync(fixture.root, { recursive: true, force: true });
  }
});

test('propagates reviewed-source verification failures from the entry path', async () => {
  const fixture = makeFixture();
  try {
    await expect(
      runAuditEvidence(
        fixture.root,
        fixture.ledgerPath,
        { requireComplete: false, verifyReviewedSources: true },
        async () => {
          throw new Error('source verification failed');
        },
      ),
    ).rejects.toThrow('source verification failed');
  } finally {
    rmSync(fixture.root, { recursive: true, force: true });
  }
});

test('keeps require-complete pending behavior without source verification', async () => {
  const fixture = makeFixture();
  try {
    let calls = 0;
    const { result, exitCode } = await runAuditEvidence(
      fixture.root,
      fixture.ledgerPath,
      { requireComplete: true, verifyReviewedSources: false },
      async () => {
        calls += 1;
      },
    );
    expect(result.pending).toBe(1);
    expect(exitCode).toBe(1);
    expect(calls).toBe(0);
  } finally {
    rmSync(fixture.root, { recursive: true, force: true });
  }
});
