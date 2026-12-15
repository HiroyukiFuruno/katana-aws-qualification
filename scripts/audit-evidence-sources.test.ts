import { expect, test } from 'bun:test';
import { readFileSync, rmSync } from 'node:fs';
import { reviewedSourceUrls, verifyAuditSources } from './audit-evidence-sources';
import { createAuditEvidenceFixture, writeAuditEvidenceLedger } from './audit-evidence-test-fixture';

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

test('audit source extraction resolves retired Private CA URLs through the display alias', () => {
  const fixture = createAuditEvidenceFixture({
    prefix: 'kaq-privateca-alias-',
    content: JSON.stringify([{ id: 'one', revision: 1, correct: ['A'] }]),
    reviewedId: 'one',
    revision: 1,
    answer: 'A',
    sourceUrl: 'https://docs.aws.amazon.com/privateca/latest/userguide/short-lived-certificates.html',
  });
  try {
    const ledgerPath = writeAuditEvidenceLedger(fixture, [
      { id: 'one', status: 'reviewed', evidence: 'evidence.md' },
    ]);
    const ledger = JSON.parse(readFileSync(ledgerPath, 'utf8'));
    expect(reviewedSourceUrls(fixture.root, ledger)).toEqual([
      'https://docs.aws.amazon.com/privateca/latest/userguide/ca-usage-mode.html',
    ]);
  } finally {
    rmSync(fixture.root, { recursive: true, force: true });
  }
});

test('audit source extraction includes RFC evidence and resolves retired AWS URLs', () => {
  const fixture = createAuditEvidenceFixture({
    prefix: 'kaq-rfc-alias-',
    content: JSON.stringify([{ id: 'one', revision: 1, correct: ['A'] }]),
    reviewedId: 'one',
    revision: 1,
    answer: 'A',
    sourceUrl: 'https://www.rfc-editor.org/rfc/rfc768',
  });
  try {
    const ledgerPath = writeAuditEvidenceLedger(fixture, [
      { id: 'one', status: 'reviewed', evidence: 'evidence.md' },
    ]);
    const ledger = JSON.parse(readFileSync(ledgerPath, 'utf8'));
    expect(reviewedSourceUrls(fixture.root, ledger)).toEqual([
      'https://www.rfc-editor.org/rfc/rfc768.html',
    ]);
  } finally {
    rmSync(fixture.root, { recursive: true, force: true });
  }
});
