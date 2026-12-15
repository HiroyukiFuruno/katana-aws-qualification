import { sourceDocumentationUrl } from '../src/sourceDocumentationUrl';
import { type Ledger, readInside } from './audit-evidence';
import { kubernetesSupplementUrls } from './audit-evidence-source-policy';

export async function verifyAuditSources(urls: string[], fetcher: typeof fetch = fetch): Promise<void> {
  for (const url of urls) {
    let response: Response;
    try {
      response = await fetcher(url, { redirect: 'manual', signal: AbortSignal.timeout(15000) });
    } catch (cause) {
      const detail = cause instanceof Error ? `${cause.name}: ${cause.message}` : String(cause);
      throw new Error(`AWS source request failed (${detail}): ${url}`, { cause });
    }
    if (!response.ok) throw new Error(`AWS source unavailable (${response.status}): ${url}`);
  }
}
export function reviewedSourceUrls(root: string, ledger: Ledger): string[] {
  const urls = new Set<string>();
  for (const entry of ledger.entries) {
    if (entry.status !== 'reviewed' || !entry.evidence) continue;
    const section = readInside(root, entry.evidence)
      .split(/^## /m)
      .find((part) => part.split('\n', 1)[0].trim() === entry.id);
    for (const match of section?.matchAll(
      /^[-*] AWS根拠: (https:\/\/(?:docs\.aws\.amazon\.com|aws\.amazon\.com|www\.rfc-editor\.org)\/\S+)\s+—/gm,
    ) ?? []) {
      urls.add(sourceDocumentationUrl(match[1]));
    }
    for (const url of kubernetesSupplementUrls(entry.id, section ?? '')) urls.add(url);
  }
  return [...urls];
}
