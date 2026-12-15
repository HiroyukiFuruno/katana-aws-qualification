import { expect, test } from 'bun:test';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { runFundamentalsAuditCli } from './check-fundamentals-audit';

const root = process.cwd();
const ledgerPath = 'docs/reviews/20261216-fundamentals-audit-ledger.json';

test('rejects an explicitly incomplete ledger by default and allows it only with --partial', async () => {
  const temporaryDirectory = mkdtempSync(join(tmpdir(), 'kaq-fundamentals-cli-'));
  try {
    const ledger = JSON.parse(readFileSync(join(root, ledgerPath), 'utf8')) as {
      entries: Record<string, unknown>;
    };
    const firstId = Object.keys(ledger.entries)[0];
    if (!firstId) throw new Error('missing fixture entry');
    delete ledger.entries[firstId];
    const candidate = join(temporaryDirectory, 'ledger.json');
    writeFileSync(candidate, JSON.stringify(ledger));
    expect(await runFundamentalsAuditCli(['--ledger', candidate], { cwd: root })).toBe(1);
    expect(await runFundamentalsAuditCli(['--partial', '--ledger', candidate], { cwd: root })).toBe(0);
  } finally {
    rmSync(temporaryDirectory, { recursive: true, force: true });
  }
});

test('rejects an evidence hash mismatch', async () => {
  const temporaryDirectory = mkdtempSync(join(tmpdir(), 'kaq-fundamentals-cli-'));
  try {
    const ledger = JSON.parse(readFileSync(join(root, ledgerPath), 'utf8')) as {
      entries: Record<string, { locales: Record<string, { evidenceSha256: string }> }>;
    };
    const firstId = Object.keys(ledger.entries)[0];
    if (!firstId) throw new Error('missing fixture entry');
    const firstLocale = ledger.entries[firstId]?.locales.ja;
    if (!firstLocale) throw new Error('missing fixture locale');
    firstLocale.evidenceSha256 = '0'.repeat(64);
    const candidate = join(temporaryDirectory, 'ledger.json');
    writeFileSync(candidate, JSON.stringify(ledger));
    expect(await runFundamentalsAuditCli(['--partial', '--ledger', candidate], { cwd: root })).toBe(1);
  } finally {
    rmSync(temporaryDirectory, { recursive: true, force: true });
  }
});

test('runs reviewed-source verification only when requested', async () => {
  let calls = 0;
  const result = await runFundamentalsAuditCli(
    ['--partial', '--verify-reviewed-sources', '--ledger', ledgerPath],
    {
      cwd: root,
      fetcher: async (_input, options) => {
        calls += 1;
        expect(options?.redirect).toBe('error');
        return new Response(null, { status: 200 });
      },
    },
  );
  expect(result).toBe(0);
  expect(calls).toBeGreaterThan(0);
});

test('keeps the CLI ledger input independent from the published files', async () => {
  const temporaryDirectory = mkdtempSync(join(tmpdir(), 'kaq-fundamentals-cli-'));
  try {
    const candidate = join(temporaryDirectory, 'ledger.json');
    cpSync(join(root, ledgerPath), candidate);
    expect(await runFundamentalsAuditCli(['--partial', '--ledger', candidate], { cwd: root })).toBe(0);
  } finally {
    rmSync(temporaryDirectory, { recursive: true, force: true });
  }
});
