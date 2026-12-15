import { expect, test } from 'bun:test';
import { localizedDocumentationSource, sourceDocumentationUrl } from '../src/sourceDocumentationUrl';

const locales = ['ja', 'en', 'de', 'es', 'fr', 'it', 'ko', 'pt', 'zh-CN', 'zh-TW'] as const;
type Locale = (typeof locales)[number];
type Source = { url: string; label: string };
type Question = { id: string; source: Source };
type Document = { units: Array<{ questions?: Question[]; checkpoints?: Question[] }> };

const sourceCases = [
  {
    ids: ['fund-route-010', 'fund-route-012'],
    original: 'https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints.html',
    english: 'https://docs.aws.amazon.com/vpc/latest/privatelink/concepts.html',
    japanese: 'https://docs.aws.amazon.com/ja_jp/vpc/latest/privatelink/concepts.html',
  },
  {
    ids: ['fund-release-010', 'fund-release-012'],
    original:
      'https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html',
    english:
      'https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html',
    japanese: 'https://aws.amazon.com/jp/builders-library/ensuring-rollback-safety-during-deployments/',
  },
  {
    ids: ['fund-testing-001', 'fund-testing-002', 'fund-testing-003'],
    original:
      'https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html',
    english: 'https://docs.aws.amazon.com/lambda/latest/dg/testing-guide.html',
    japanese:
      'https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html',
  },
  {
    ids: ['fundamentals.networking-basics.checkpoint.transport.v1'],
    original: 'https://www.rfc-editor.org/rfc/rfc768',
    english: 'https://www.rfc-editor.org/rfc/rfc768.html',
    japanese: 'https://www.rfc-editor.org/rfc/rfc768.html',
  },
] as const;

async function readQuestions(locale: Locale, filename: string): Promise<Question[]> {
  const path =
    locale === 'ja'
      ? `public/fundamentals/${filename}`
      : `public/translations/${locale}/fundamentals/${filename}`;
  const document = (await Bun.file(path).json()) as Document;
  return document.units.flatMap((unit) => [...(unit.questions ?? []), ...(unit.checkpoints ?? [])]);
}

test('current fundamentals assets retain old sources while all ten locales resolve aliases', async () => {
  for (const sourceCase of sourceCases) {
    for (const locale of locales) {
      const filename = sourceCase.ids[0].includes('checkpoint') ? 'checkpoints.json' : 'content.json';
      const questions = await readQuestions(locale, filename);
      for (const id of sourceCase.ids) {
        const question = questions.find((candidate) => candidate.id === id);
        expect(question?.source.url, `${locale}/${id} source`).toBe(sourceCase.original);
        expect(
          localizedDocumentationSource(
            question?.source ?? { label: '', url: sourceCase.original },
            locale,
          ).url,
          `${locale}/${id} display`,
        ).toBe(locale === 'ja' ? sourceCase.japanese : sourceCase.english);
      }
    }
    expect(sourceDocumentationUrl(sourceCase.original)).toBe(sourceCase.english);
  }
});

test('unknown source URLs remain untouched', () => {
  const unknown = 'https://example.com/unchanged-source';
  expect(sourceDocumentationUrl(unknown)).toBe(unknown);
  for (const locale of locales)
    expect(localizedDocumentationSource({ label: 'unknown', url: unknown }, locale).url).toBe(unknown);
});
