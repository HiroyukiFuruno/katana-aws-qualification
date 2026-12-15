import { readFileSync } from 'node:fs';
import { isAbsolute, resolve } from 'node:path';
import { checkFundamentalsAudit } from './fundamentals-audit-gate';
import type { AuditLedger } from './fundamentals-audit-gate-core';
import { verifyFundamentalsAwsUrls } from './fundamentals-audit-network';

const DEFAULT_LEDGER = 'docs/reviews/20261216-fundamentals-audit-ledger.json';
type UrlFetcher = (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;

type CliOptions = {
  cwd?: string;
  fetcher?: UrlFetcher;
};

function usage(): string {
  return [
    'Usage: bun scripts/check-fundamentals-audit.ts [--partial] [--verify-reviewed-sources] [--ledger PATH]',
    '',
    'The default requires every published question to be reviewed.',
    '--partial allows a ledger with pending entries; --verify-reviewed-sources checks reviewed AWS URLs.',
  ].join('\n');
}

function parseArgs(args: string[]) {
  let partial = false;
  let verifySources = false;
  let ledgerPath = DEFAULT_LEDGER;
  for (let index = 0; index < args.length; index += 1) {
    const argument = args[index];
    if (argument === '--partial') partial = true;
    else if (argument === '--verify-reviewed-sources') verifySources = true;
    else if (argument === '--ledger') {
      const value = args[index + 1];
      if (!value) throw new Error('--ledger requires a path');
      ledgerPath = value;
      index += 1;
    } else if (argument === '--help' || argument === '-h') {
      console.log(usage());
      return null;
    } else throw new Error(`unknown option: ${argument}\n${usage()}`);
  }
  return { partial, verifySources, ledgerPath };
}

export async function runFundamentalsAuditCli(
  args: string[],
  options: CliOptions = {},
): Promise<number> {
  try {
    const parsed = parseArgs(args);
    if (!parsed) return 0;
    const root = options.cwd ?? process.cwd();
    const ledgerPath = isAbsolute(parsed.ledgerPath)
      ? parsed.ledgerPath
      : resolve(root, parsed.ledgerPath);
    const ledger = JSON.parse(readFileSync(ledgerPath, 'utf8')) as AuditLedger;
    const result = checkFundamentalsAudit(root, ledger, !parsed.partial);
    console.log(
      `Fundamentals audit: total=${result.total} reviewed=${result.reviewed} pending=${result.pending} sourceUnits=${result.sourceUnits}`,
    );
    if (parsed.verifySources) {
      await verifyFundamentalsAwsUrls(ledger, options.fetcher ?? fetch);
      console.log('Fundamentals audit: reviewed AWS sources reachable');
    }
    return 0;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`Fundamentals audit failed: ${message}`);
    return 1;
  }
}

if (import.meta.main) process.exitCode = await runFundamentalsAuditCli(process.argv.slice(2));
