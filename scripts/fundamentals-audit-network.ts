import { localizedDocumentationSource, sourceDocumentationUrl } from '../src/sourceDocumentationUrl';
import { checkFundamentalsAudit } from './fundamentals-audit-gate';
import { type AuditLedger, fail, LOCALES, required } from './fundamentals-audit-gate-core';

type AuditUrlFetcher = (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;

export async function verifyFundamentalsAwsUrls(
  ledger: AuditLedger,
  fetcher: AuditUrlFetcher = fetch,
): Promise<void> {
  const urls = new Set<string>();
  for (const [id, entry] of Object.entries(ledger.entries))
    for (const locale of LOCALES) {
      const evidence = required(entry.locales[locale], `${id}/${locale}: missing evidence`);
      if (evidence.status === 'reviewed') {
        urls.add(localizedDocumentationSource({ label: '', url: evidence.awsUrl }, locale).url);
        for (const url of evidence.sourceUrls) urls.add(sourceDocumentationUrl(url));
      }
    }
  for (const url of urls) assertAllowedSourceUrl(url);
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

function assertAllowedSourceUrl(value: string): void {
  let parsed: URL;
  try {
    parsed = new URL(value);
  } catch {
    fail(`invalid source URL: ${value}`);
  }
  if (
    parsed.protocol !== 'https:' ||
    !['aws.amazon.com', 'd1.awsstatic.com', 'docs.aws.amazon.com', 'www.rfc-editor.org'].includes(
      parsed.hostname,
    )
  )
    fail(`invalid source URL: ${value}`);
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
