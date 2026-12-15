import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { type NarrativeJson, narrativeUnits } from '../../../scripts/fundamentals-translation-data';
import { narrativeLocales } from '../../../scripts/natural-narrative-translation';
import { localeText } from './candidate-locale';

const questionHash = '7710fc897bc66e7e103d7952d33f698072f5a2339e08a29602ac4a91337e5d2e';
const indexHash = 'cfa3bc24c0a317931a3dd5f7f02012c93c1a02c9b803b2e3e71cb56b94b49bc5';
export const paths = [
  'fundamentals/content.json',
  'fundamentals/delivery/networking-basics.json',
  'fundamentals/delivery/index.json',
] as const;
type FixtureOptions = { missingLocale?: string; oldProvenance?: boolean };
export async function createFixture(options: FixtureOptions = {}) {
  const root = await mkdtemp(join(tmpdir(), 'kaq-limited-candidate-'));
  const historyRoot = await mkdtemp(join(tmpdir(), 'kaq-limited-candidate-history-'));
  const questionData = {
    units: [
      {
        questions: [
          {
            id: 'fund-network-101',
            prompt: 'TCPの配送を確認する問題です。',
            choices: ['A', 'B', 'C'].map((id) => ({ id, text: id })),
            correct: ['B'],
          },
        ],
      },
    ],
  } satisfies NarrativeJson;
  const indexData = {
    units: [0, 1, 2, 3, 4].map((index) => ({
      objective: `通信の目標${index}`,
      title: `通信の単元${index}`,
    })),
  } satisfies NarrativeJson;
  const dataByPath: Record<string, NarrativeJson> = {
    'fundamentals/content.json': questionData,
    'fundamentals/delivery/networking-basics.json': questionData,
    'fundamentals/delivery/index.json': indexData,
  };
  const plans = paths.map((path) => {
    const data = dataByPath[path];
    const unit = narrativeUnits(data).find((candidate) =>
      path.endsWith('index.json') ? candidate.path.join('.') === 'units.4' : true,
    );
    if (!unit) throw new Error(`Missing fixture unit: ${path}`);
    const source = {
      ...unit,
      hash: path.endsWith('index.json') ? indexHash : questionHash,
    };
    return { path, data, unit, source };
  });
  const jobs = plans.map(({ path, data, unit, source }) => ({
    path,
    data,
    units: [{ unit, source }],
  }));
  await mkdir(join(historyRoot, 'cache'), { recursive: true });
  for (const locale of narrativeLocales) {
    for (const { path, data } of plans) {
      const translated = structuredClone(data);
      const unit = narrativeUnits(translated)[0];
      if (!unit) throw new Error(`Missing translated fixture unit: ${locale}/${path}`);
      const texts = unit.fields.map((_, index) => localeText(locale, index));
      for (const [index, field] of unit.fields.entries()) {
        let cursor = translated as Record<string, NarrativeJson>;
        const fullPath = [...unit.path, ...field.path];
        for (const segment of fullPath.slice(0, -1))
          cursor = cursor[segment] as Record<string, NarrativeJson>;
        cursor[fullPath.at(-1) as string] = texts[index];
      }
      const translatedPath = join(root, 'public/translations', locale, path);
      await mkdir(join(translatedPath, '..'), { recursive: true });
      await writeFile(translatedPath, JSON.stringify(translated));
    }
    const natural: Record<string, unknown> = {};
    const payload: Record<string, string> = {};
    for (const { path, unit, source } of plans) {
      const targetIndex = narrativeUnits(dataByPath[path]).findIndex(
        (candidate) => candidate.hash === unit.hash,
      );
      const recordCount = Math.max(targetIndex + 1, 2);
      natural[path] = {
        sourceHash: 'old-source',
        payloadHash: 'old-payload',
        units: Array.from({ length: recordCount }, (_, index) =>
          index === targetIndex
            ? {
                id: 'target',
                hash: unit.hash,
                model: options.oldProvenance ? `fresh-model-${source.hash}` : 'old-model',
                thread: options.oldProvenance ? `fresh-thread-${source.hash}` : 'old-thread',
              }
            : {
                id: `untouched-${index}`,
                hash: `keep-${locale}-${index}`,
                model: 'keep-model',
                thread: 'keep-thread',
              },
        ),
      };
      payload[path] = 'old-payload';
    }
    const naturalPath = join(root, 'public/translations', locale, 'natural-manifest.json');
    const payloadPath = join(root, 'public/translations', locale, 'payload-manifest.json');
    await writeFile(naturalPath, JSON.stringify(natural));
    await writeFile(payloadPath, JSON.stringify(payload));
    if (options.missingLocale === locale) await rm(join(root, 'public/translations', locale, paths[0]));
  }

  for (const { source, unit } of plans) {
    const locales = Object.fromEntries(
      narrativeLocales.map((locale) => [
        locale,
        unit.fields.map((_, index) => localeText(locale, index)),
      ]),
    );
    await writeFile(
      join(historyRoot, 'cache', `narrative-${source.hash}.json`),
      JSON.stringify({
        locales,
        model: `fresh-model-${source.hash}`,
        thread: `fresh-thread-${source.hash}`,
      }),
    );
    if (source.hash === questionHash)
      await writeFile(
        join(historyRoot, 'cache', `review-${source.hash}.json`),
        JSON.stringify({
          review: { id: 'fund-network-101', status: 'pass', rationale: 'Fixture review.', issues: [] },
          model: 'fresh-review-model',
          thread: 'fresh-review-thread',
        }),
      );
  }
  return { root, historyRoot, jobs };
}
export const dispose = (fixture: { root: string; historyRoot: string }) =>
  Promise.all([
    rm(fixture.root, { recursive: true, force: true }),
    rm(fixture.historyRoot, { recursive: true, force: true }),
  ]);
