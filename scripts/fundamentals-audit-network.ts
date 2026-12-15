import { localizedDocumentationSource, sourceDocumentationUrl } from '../src/sourceDocumentationUrl';
import { checkFundamentalsAudit } from './fundamentals-audit-gate';
import { type AuditLedger, fail, type Locale } from './fundamentals-audit-gate-core';

type AuditUrlFetcher = (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;

export async function verifyFundamentalsAwsUrls(
  ledger: AuditLedger,
  fetcher: AuditUrlFetcher = fetch,
): Promise<void> {
  const urls = new Set<string>();
  for (const entry of Object.values(ledger.entries))
    for (const [locale, evidence] of Object.entries(entry.locales) as [
      Locale,
      (typeof entry.locales)[Locale],
    ][])
      if (evidence.status === 'reviewed') {
        urls.add(localizedDocumentationSource({ label: '', url: evidence.awsUrl }, locale).url);
        for (const url of evidence.sourceUrls) urls.add(sourceDocumentationUrl(url));
      }
  for (const url of urls) {
    let response: Response;
    try {
      response = await fetcher(url, { redirect: 'error' });
    } catch (error) {
      throw new Error(`AWS URL request failed: ${url}`, { cause: error });
    }
    if (!response.ok) fail(`AWS URL is unreachable (${response.status} ${response.statusText}): ${url}`);
  }
}
export async function runFundamentalsAudit(
  root: string,
  ledger: AuditLedger,
  fetcher: AuditUrlFetcher = fetch,
) {
  const result = checkFundamentalsAudit(root, ledger, true);
  await verifyFundamentalsAwsUrls(ledger, fetcher);
  return result;
}
