import overrides from '../src/question-source-overrides.json' with { type: 'json' };
import aliases from '../src/source-url-aliases.json' with { type: 'json' };
import { verifyAuditSources } from './audit-evidence-sources';

type OverrideSource = { label: string; url: string };

const overrideSourceUrls = Object.values(overrides as Record<string, OverrideSource[]>).flatMap(
  (sources) => sources.map((source) => source.url),
);

// 元URLは廃止済みでもaliasの対象になり得るため、実際に検査するのは移行先だけにする。
export const questionSourceUrls = [...new Set([...overrideSourceUrls, ...Object.values(aliases)])];

function canonicalUrl(body: string): string | undefined {
  for (const tag of body.matchAll(/<link\b[^>]*>/gi)) {
    const attributes = tag[0];
    const rel = attributes
      .match(/\brel=["']([^"']+)["']/i)?.[1]
      ?.split(/\s+/)
      .map((value) => value.toLowerCase());
    if (!rel?.includes('canonical')) continue;
    return attributes.match(/\bhref=["']([^"']+)["']/i)?.[1];
  }
  return undefined;
}

function normalizeUrl(value: string, base?: string): string {
  return new URL(value, base).toString().replace(/\/$/, '');
}

export type QuestionSourceVerification = {
  checked: number;
  canonicalMissing: string[];
};

export async function verifyQuestionSourceOverrides(
  urls: string[] = questionSourceUrls,
  fetcher: typeof fetch = fetch,
): Promise<QuestionSourceVerification> {
  const responses = new Map<string, Response>();
  const recordingFetcher = (input: RequestInfo | URL, init?: RequestInit) =>
    fetcher(input, init).then((response) => {
      responses.set(input.toString(), response);
      return response;
    });
  await verifyAuditSources(urls, recordingFetcher as typeof fetch);
  const failures: string[] = [];
  const canonicalMissing: string[] = [];
  for (const url of urls) {
    const response = responses.get(url);
    if (!response) throw new Error(`AWS source response was not recorded: ${url}`);
    const canonical = canonicalUrl(await response.text());
    if (!canonical) {
      canonicalMissing.push(url);
      continue;
    }
    if (normalizeUrl(canonical, url) !== normalizeUrl(url)) {
      failures.push(`${url}: canonical points to ${new URL(canonical, url).toString()}`);
    }
  }
  if (failures.length > 0) {
    throw new Error(`AWS source directness check failed:\n${failures.join('\n')}`);
  }
  return { checked: urls.length, canonicalMissing };
}

if (import.meta.main) {
  const result = await verifyQuestionSourceOverrides();
  console.log(
    `Verified ${result.checked} question-source and alias destination URLs; canonical missing: ${result.canonicalMissing.length}.`,
  );
  if (result.canonicalMissing.length > 0) {
    console.log(`Canonical not inspected: ${result.canonicalMissing.join(', ')}`);
  }
}
