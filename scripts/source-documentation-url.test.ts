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
    ja: '08363011a7f55b032c915cf846a446cb5cce72f90c2c94e1070d210aee70bc52',
    en: '45f6d98739cdb9b9fc9e5c402344799f34d66c9d822b092bcbd3acada4629953',
    de: 'f40a0c8f11b27376d5dbf2b71e673c713e689305763fd27b91fc6ec8e423245f',
    es: '904579ede4604aa5200f444abaf89be417a9f1cd51c9e24777040bff43e0fa23',
    fr: 'ac5eebbd63307bd80f74de3882b7ed9dd44b1235a1fab846765325636e2029cb',
    it: 'c19e2c44001e9b9029b2321ba971618e48d52b27c8294007d3b37aa448cb586e',
    ko: '4cc9f210c464117c4702afcfc91f755aebd1aa1736a9fc751ad2f60a800dbfaa',
    pt: '3ff8c431d63ca8dfeef6d2310e266f7c1c9f899ba1c756b6e3395f7890029b10',
    'zh-CN': 'de82c5f418be0672cddef39860ef976ec007b78ccab3918d0ae37279302814df',
    'zh-TW': '7bb1b81576659e8423b97ac73360b02d14cbb2346d89aad8ae288abc29b01787',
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
