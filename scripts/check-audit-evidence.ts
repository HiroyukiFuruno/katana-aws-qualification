import { readFileSync } from 'node:fs';
import { checkAuditEvidence } from './audit-evidence';
import { reviewedSourceUrls, verifyAuditSources } from './audit-evidence-sources';

const [ledgerPath, ...options] = process.argv.slice(2);
if (!ledgerPath || options.some((option) => option !== '--require-complete')) {
  throw new Error('Usage: bun scripts/check-audit-evidence.ts <ledger.json> [--require-complete]');
}
const ledger = JSON.parse(readFileSync(ledgerPath, 'utf8'));
const result = checkAuditEvidence(process.cwd(), ledger);
console.log(`Evidence records: ${result.reviewed}/${result.total}; pending: ${result.pending}`);
if (options.includes('--require-complete')) {
  if (result.pending > 0) process.exitCode = 1;
  else await verifyAuditSources(reviewedSourceUrls(process.cwd(), ledger));
}
