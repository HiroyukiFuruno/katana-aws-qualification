import { checkFundamentalsAudit } from './fundamentals-audit-gate';
import { type AuditLedger, fail } from './fundamentals-audit-gate-core';

export async function verifyFundamentalsAwsUrls(
  ledger: AuditLedger,
  fetcher: typeof fetch = fetch,
): Promise<void> {
  const urls = new Set<string>();
  for (const entry of Object.values(ledger.entries))
    for (const evidence of Object.values(entry.locales))
      if (evidence.status === 'reviewed') {
        urls.add(evidence.awsUrl);
        for (const url of evidence.sourceUrls) urls.add(url);
      }
  for (const url of urls) {
    const response = await fetcher(url, { redirect: 'error' });
    if (!response.ok) fail(`AWS URL is unreachable: ${url}`);
  }
}
export async function runFundamentalsAudit(
  root: string,
  ledger: AuditLedger,
  fetcher: typeof fetch = fetch,
) {
  const result = checkFundamentalsAudit(root, ledger, true);
  await verifyFundamentalsAwsUrls(ledger, fetcher);
  return result;
}
