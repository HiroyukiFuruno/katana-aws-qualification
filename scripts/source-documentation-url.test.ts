import { expect, test } from 'bun:test';
import { createHash } from 'node:crypto';
import { officialGuideLink } from '../src/certificationGuides';
import type { FundamentalsContent } from '../src/fundamentals/types';
import japanese from '../src/source-url-aliases.ja.json' with { type: 'json' };
import aliases from '../src/source-url-aliases.json' with { type: 'json' };
import { localizedDocumentationSource, sourceDocumentationUrl } from '../src/sourceDocumentationUrl';
import type { CheckpointDocument } from './fundamentals-delivery/source';

test('source URL aliases are exact HTTPS destinations without chains or cycles', () => {
  expect(Object.keys(aliases)).toHaveLength(14);
  for (const [source, destination] of Object.entries(aliases)) {
    expect(source.startsWith('https://')).toBe(true);
    expect(destination.startsWith('https://')).toBe(true);
    expect(aliases[destination as keyof typeof aliases]).toBeUndefined();
    expect(destination).not.toBe(source);
  }
});

test('only own known aliases are applied', () => {
  const original = Object.keys(aliases)[0];
  expect(sourceDocumentationUrl(original)).toBe(aliases[original as keyof typeof aliases]);
  expect(sourceDocumentationUrl('https://example.com/unknown')).toBe('https://example.com/unknown');
  expect(sourceDocumentationUrl('toString')).toBe('toString');
});

test('data protection source uses the live English guide while retaining the Japanese alias', () => {
  const original = 'https://docs.aws.amazon.com/security/latest/userguide/data-protection.html';
  const english =
    'https://docs.aws.amazon.com/prescriptive-guidance/latest/encryption-best-practices/encryption-best-practices.html';
  expect(sourceDocumentationUrl(original)).toBe(english);
  for (const locale of ['en', 'de', 'es', 'fr', 'it', 'ko', 'pt', 'zh-CN', 'zh-TW'] as const) {
    expect(localizedDocumentationSource({ url: original, label: 'Original source' }, locale)).toEqual({
      url: english,
      label: 'Original source',
      locale: undefined,
    });
  }
  expect(localizedDocumentationSource({ url: original, label: 'Original source' }, 'ja')).toEqual({
    url: 'https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/encryption-best-practices/welcome.html',
    label: 'AWS サービスの暗号化のベストプラクティス',
    locale: 'ja',
  });
});

test('Private CA short-lived guide resolves to its current canonical page', () => {
  const original =
    'https://docs.aws.amazon.com/privateca/latest/userguide/short-lived-certificates.html';
  const canonical = 'https://docs.aws.amazon.com/privateca/latest/userguide/ca-usage-mode.html';
  expect(sourceDocumentationUrl(original)).toBe(canonical);
  for (const locale of ['ja', 'en', 'de', 'es', 'fr', 'it', 'ko', 'pt', 'zh-CN', 'zh-TW'] as const)
    expect(localizedDocumentationSource({ url: original, label: 'AWS Private CA' }, locale).url).toBe(
      canonical,
    );
  expect(Object.values(aliases)).not.toContain(original);
});

test('Private CA alias leaves current and historical asset bytes unchanged', async () => {
  const expected = {
    ja: '14b5f8b3beb8939aff5f79febeb4026b0b5d2bee71fee97446d45390ea995617',
    en: 'a7efe376793d8b8c70fd9025fb6b1a93005664bfb846015257470a3a21067bbb',
    de: '53deca78509c8e40444eb5da93ddee1737bf1c9313e66afe74b22815ee22b975',
    es: '89cf3371a8c5761b17ae84d7c5ae84874adabb05721d9714d2ad984f3cbb377a',
    fr: '017b045ae1e18fdc78da9f5cd300d772aa3e67fc6061fa8c9a89f26b7770ce19',
    it: '59907a273b3a349d821e4198533ec0242da6521c6d837e1e0fd1cb48fd1638a7',
    ko: '25db437066fb5c7778e39902014d625dbf14b50697ba9abec9621938e0fb5b67',
    pt: 'c9396a574d7b3fb2e6d126797b3d9640307e73c8aad93b4056812e23f0005416',
    'zh-CN': 'babcada8a0cf617aa2602f09d5d16eba925cd3a62915585dce226a1858685eb8',
    'zh-TW': 'c0b5c2be9c1ad33955e81a7535159dc3b64cc0e3a092e9010ca6b4d5ac8f5cd5',
  } as const;
  for (const [locale, sha] of Object.entries(expected)) {
    const path =
      locale === 'ja'
        ? 'public/courses/scs-c03/full-mock-2026-11.json'
        : `public/translations/${locale}/courses/scs-c03/full-mock-2026-11.json`;
    const content = await Bun.file(path).arrayBuffer();
    expect(createHash('sha256').update(Buffer.from(content)).digest('hex')).toBe(sha);
    const data = (await Bun.file(path).json()) as { id: string; source: { url: string } }[];
    expect(data.find((question) => question.id === 'scs-c03-d5-048')?.source.url).toBe(
      'https://docs.aws.amazon.com/privateca/latest/userguide/short-lived-certificates.html',
    );
  }
});

test('verified Japanese AWS references use the actual Japanese destination and a clear Japanese label', () => {
  for (const [url, expected] of Object.entries(japanese)) {
    const shown = localizedDocumentationSource({ url, label: 'Original source' }, 'ja');
    expect(shown).toEqual({ ...expected, locale: 'ja' });
    expect(new URL(shown.url).pathname).toMatch(/^\/(?:ja_jp|jp)\//);
    expect(shown.label).toMatch(/[ぁ-んァ-ン一-龯]/);
    expect(localizedDocumentationSource({ url, label: 'Original source' }, 'de')).toEqual({
      url: sourceDocumentationUrl(url),
      label: 'Original source',
      locale: undefined,
    });
  }
  expect(localizedDocumentationSource({ url: 'toString', label: 'Original source' }, 'ja')).toEqual({
    url: 'toString',
    label: 'Original source',
    locale: undefined,
  });
});

test('a verified Japanese lesson link has a counterpart for learners in other languages', () => {
  const source = {
    url: 'https://docs.aws.amazon.com/ja_jp/vpc/latest/userguide/route-table-options.html',
    label: 'VPC routing options',
  };
  expect(localizedDocumentationSource(source, 'ja')).toEqual({ ...source, locale: 'ja' });
  for (const locale of ['en', 'de'] as const) {
    expect(localizedDocumentationSource(source, locale)).toEqual({
      label: source.label,
      url: 'https://docs.aws.amazon.com/vpc/latest/userguide/route-table-options.html',
      locale: undefined,
    });
  }
});

test('AWS references in the current fundamentals material have verified Japanese sources', async () => {
  const content: FundamentalsContent = await Bun.file('public/fundamentals/content.json').json();
  const checkpointData: CheckpointDocument = await Bun.file(
    'public/fundamentals/checkpoints.json',
  ).json();
  const sources = [
    ...content.units.flatMap((unit) => [
      ...unit.sections.map(({ source }) => source),
      ...unit.questions.map(({ source }) => source),
    ]),
    ...checkpointData.units.flatMap((unit) => unit.checkpoints.map(({ source }) => source)),
  ];
  const official = new Set(['aws.amazon.com', 'docs.aws.amazon.com']);
  for (const source of sources.filter(({ url }) => official.has(new URL(url).hostname))) {
    expect(localizedDocumentationSource(source, 'ja').locale, source.url).toBe('ja');
  }
});

test('guide link corrects the English MLA guide and retains live localized paths and languages', () => {
  const english = officialGuideLink('machine-learning-engineer-associate-01', 'en');
  expect(english.language).toBe('en');
  expect(english.href).toBe(
    aliases[
      'https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-01/machine-learning-engineer-associate-01.html'
    ],
  );

  const japanese = officialGuideLink('machine-learning-engineer-associate-01', 'ja');
  expect(japanese.language).toBe('ja');
  expect(japanese.href).toContain('/ja_jp/aws-certification/latest/');
});
