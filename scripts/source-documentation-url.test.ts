import { expect, test } from 'bun:test';
import { createHash } from 'node:crypto';
import { officialGuideLink } from '../src/certificationGuides';
import type { FundamentalsContent } from '../src/fundamentals/types';
import japanese from '../src/source-url-aliases.ja.json' with { type: 'json' };
import aliases from '../src/source-url-aliases.json' with { type: 'json' };
import { localizedDocumentationSource, sourceDocumentationUrl } from '../src/sourceDocumentationUrl';
import type { CheckpointDocument } from './fundamentals-delivery/source';

test('source URL aliases are exact HTTPS destinations without chains or cycles', () => {
  expect(Object.keys(aliases)).toHaveLength(16);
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
    ja: 'aca056dedc16c90cf0a2ebc3f17b3e0424b7229b5bffb6337fd1d243e7e8abd3',
    en: '9a042019f6afa14cdfca422c81bd0f4f1101c32755fa48a6077771e294abb7b5',
    de: '8b1f78df630ce420dc28c5c7a69afae0486a3b5b13596b7bd06f1a2adae56b36',
    es: '597a1505f1e1513f50a554ecd6eda605db77e1ef142687aeb771759bd8b7887d',
    fr: 'a8eb192961d0980c9c0afa8080c96be6c635add03c6694d2cfd1f7016270eebc',
    it: 'fae3fa3466f554ef6bdaa0d1674cff42f57eeb10a7591a2fff7cc03476a1fb30',
    ko: '34f110cb88b5e1b96db94db76c378bb55a0aab913642b3935e692bca06007c06',
    pt: 'e5953eae71f9d8ceac6a541778ff2d20e49f38c4f13701321192e7820ee93fc5',
    'zh-CN': '3c7c89475cc8ab5c5d83e40f8998421f1ab1a6a25a13dd0b6d8ec87e1d7eca54',
    'zh-TW': '2c9ef3f932f774c7a67a904679a4d5ec67a77489daf2db5e8975f4a792ae65ab',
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
