import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { questionAdditionalSources } from '../src/questionAdditionalSources';
import { sourceDocumentationUrl } from '../src/sourceDocumentationUrl';
import { questionSha } from './fundamentals-audit-evidence';
import { copyDelivery as copyPublishedDelivery } from './fundamentals-audit-fixture-io';
import { displaySources, officialSource } from './fundamentals-audit-fixture-sources';
import { type Asset, type AuditLedger, LOCALES, type Unit } from './fundamentals-audit-gate-core';
export const root = process.cwd();
export const read = <T>(path: string) => JSON.parse(readFileSync(path, 'utf8')) as T;
export const hash = (path: string) => createHash('sha256').update(readFileSync(path)).digest('hex');
export const index = read<{ units: Unit[] }>('public/fundamentals/delivery/index.json');
export const copyDelivery = copyPublishedDelivery;
const learningByLocale = Object.fromEntries(
  LOCALES.map((locale) => {
    const path =
      locale === 'ja'
        ? 'public/fundamentals/content.json'
        : `public/translations/${locale}/fundamentals/content.json`;
    const value = read<{
      units?: { questions?: Array<{ id: string; learning?: { concept: string; reason: string } }> }[];
    }>(path);
    return [
      locale,
      new Map(
        (value.units ?? []).flatMap((unit) =>
          (unit.questions ?? []).flatMap((question) =>
            question.learning ? [[question.id, question.learning] as const] : [],
          ),
        ),
      ),
    ];
  }),
) as Record<(typeof LOCALES)[number], Map<string, { concept: string; reason: string }>>;
function localizedQuestion(
  baseRoot: string,
  locale: (typeof LOCALES)[number],
  question: Asset['finalQuestions'][number],
) {
  const prefix =
    locale === 'ja'
      ? 'public/fundamentals/delivery'
      : `public/translations/${locale}/fundamentals/delivery`;
  const asset = read<Asset>(
    join(baseRoot, `${prefix}/${question.unitId.replace('fundamentals.', '')}.json`),
  );
  return {
    ...(asset.checkpoints.concat(asset.finalQuestions).find(({ id }) => id === question.id) ?? question),
    learning: learningByLocale[locale].get(question.id),
  };
}
export const ledger = (baseRoot = root): AuditLedger => {
  const assets = Object.fromEntries(
    LOCALES.map((locale) => {
      const prefix =
        locale === 'ja'
          ? 'public/fundamentals/delivery'
          : `public/translations/${locale}/fundamentals/delivery`;
      return [
        locale,
        {
          index: `${prefix}/index.json`,
          indexSha256: hash(join(baseRoot, `${prefix}/index.json`)),
          units: Object.fromEntries(
            index.units.map((unit) => {
              const path = `${prefix}/${unit.unitId.replace('fundamentals.', '')}.json`;
              return [unit.unitId, { path, sha256: hash(join(baseRoot, path)) }];
            }),
          ),
        },
      ];
    }),
  ) as AuditLedger['assets'];
  const entries: AuditLedger['entries'] = {};
  for (const unit of index.units) {
    const asset = read<Pick<Asset, 'checkpoints' | 'finalQuestions'>>(
      join(baseRoot, `public/fundamentals/delivery/${unit.unitId.replace('fundamentals.', '')}.json`),
    );
    for (const question of [...asset.checkpoints, ...asset.finalQuestions])
      entries[question.id] = {
        unitId: question.unitId,
        revision: question.revision,
        correct: question.correct,
        awsUrl:
          question.source?.url ??
          'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html',
        locales: Object.fromEntries(
          LOCALES.map((locale) => [
            locale,
            {
              status: baseRoot === root ? 'partial' : 'reviewed',
              assetPath: assets[locale].units[question.unitId].path,
              assetSha256: assets[locale].units[question.unitId].sha256,
              evidencePath: assets[locale].units[question.unitId].path,
              evidenceSha256: assets[locale].units[question.unitId].sha256,
              revision: question.revision,
              correct: question.correct,
              awsUrl:
                question.source?.url ??
                'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html',
              displayUrl: sourceDocumentationUrl(
                question.source?.url ??
                  'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html',
              ),
              displaySources: displaySources(question),
              sourceUrls: [
                'https://www.rfc-editor.org/rfc/rfc9293',
                question.source?.url ??
                  'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html',
                ...questionAdditionalSources(question)
                  .map((source) => source.url)
                  .filter(officialSource),
              ],
              awsReachable: true,
              support: '確認済み',
              meaning: '確認済み',
              prompt: '確認済み',
              choices: '確認済み',
              explanation: '確認済み',
              answer: '確認済み',
              learning: learningByLocale[locale].has(question.id) ? '確認済み' : 'not_applicable',
              questionSha256: questionSha(localizedQuestion(baseRoot, locale, question)),
            },
          ]),
        ),
      } as AuditLedger['entries'][string];
  }
  if (baseRoot !== root) {
    for (const locale of LOCALES) {
      const evidencePath = `audit-evidence/${locale}.md`;
      mkdirSync(join(baseRoot, 'audit-evidence'), { recursive: true });
      const text = Object.entries(entries)
        .map(([id, entry]) => {
          const evidence = entry.locales[locale];
          return `## ${id}\n- locale: ${locale}\n- revision: ${evidence.revision}\n- correct: ${evidence.correct.join(',')}\n- asset SHA: ${evidence.assetSha256}\n- question SHA: ${evidence.questionSha256}\n- source URLs: ${evidence.sourceUrls.join('|')}\n- AWS URL: ${evidence.awsUrl}\n- display URL: ${evidence.displayUrl}\n- display sources: ${evidence.displaySources.map((source) => `${source.originalUrl}=>${source.displayUrl}`).join('|')}\n- support: ${evidence.support}\n- meaning: ${evidence.meaning}\n- prompt: ${evidence.prompt}\n- choices: ${evidence.choices}\n- explanation: ${evidence.explanation}\n- answer: ${evidence.answer}\n- learning: ${evidence.learning}\n`;
        })
        .join('\n');
      writeFileSync(join(baseRoot, evidencePath), text);
      const evidenceSha256 = hash(join(baseRoot, evidencePath));
      for (const entry of Object.values(entries)) {
        entry.locales[locale].evidencePath = evidencePath;
        entry.locales[locale].evidenceSha256 = evidenceSha256;
      }
    }
  }
  return { deliveryRevision: '2026-11-learning', assets, entries };
};
