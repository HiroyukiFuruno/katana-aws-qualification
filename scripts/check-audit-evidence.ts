import { readFileSync } from 'node:fs';
import { checkAuditEvidence } from './audit-evidence';
import { reviewedSourceUrls, verifyAuditSources } from './audit-evidence-sources';

export type AuditEvidenceOptions = {
  requireComplete: boolean;
  verifyReviewedSources: boolean;
};

type AuditEvidenceResult = ReturnType<typeof checkAuditEvidence>;
type SourceVerifier = (urls: string[]) => Promise<void>;

export function parseAuditEvidenceOptions(options: string[]): AuditEvidenceOptions {
  if (
    options.some((option) => option !== '--require-complete' && option !== '--verify-reviewed-sources')
  ) {
    throw new Error(
      'Usage: bun scripts/check-audit-evidence.ts <ledger.json> [--require-complete] [--verify-reviewed-sources]',
    );
  }
  return {
    requireComplete: options.includes('--require-complete'),
    verifyReviewedSources: options.includes('--verify-reviewed-sources'),
  };
}

export async function runAuditEvidence(
  cwd: string,
  ledgerPath: string,
  options: AuditEvidenceOptions,
  verifySources: SourceVerifier = (urls) => verifyAuditSources(urls),
): Promise<{ result: AuditEvidenceResult; exitCode: number | undefined }> {
  const ledger = JSON.parse(readFileSync(ledgerPath, 'utf8'));
  const result = checkAuditEvidence(cwd, ledger);
  if (options.verifyReviewedSources || (options.requireComplete && result.pending === 0)) {
    await verifySources(reviewedSourceUrls(cwd, ledger));
  }
  return {
    result,
    exitCode: options.requireComplete && result.pending > 0 ? 1 : undefined,
  };
}

if (import.meta.main) {
  const [ledgerPath, ...rawOptions] = process.argv.slice(2);
  if (!ledgerPath) {
    throw new Error(
      'Usage: bun scripts/check-audit-evidence.ts <ledger.json> [--require-complete] [--verify-reviewed-sources]',
    );
  }
  const options = parseAuditEvidenceOptions(rawOptions);
  const { result, exitCode } = await runAuditEvidence(process.cwd(), ledgerPath, options);
  console.log(`Evidence records: ${result.reviewed}/${result.total}; pending: ${result.pending}`);
  if (exitCode !== undefined) process.exitCode = exitCode;
}
