import { type Ledger, readInside } from './audit-evidence';

export async function verifyAuditSources(urls: string[], fetcher: typeof fetch = fetch): Promise<void> {
  for (const url of urls) {
    const response = await fetcher(url, { redirect: 'manual', signal: AbortSignal.timeout(15000) });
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
      /^[-*] AWS根拠: (https:\/\/(?:docs\.aws\.amazon\.com|aws\.amazon\.com)\/\S+)\s+—/gm,
    ) ?? []) {
      urls.add(match[1]);
    }
  }
  return [...urls];
}
