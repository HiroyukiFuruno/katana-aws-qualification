import { createHash } from 'node:crypto';
import { readFileSync, realpathSync } from 'node:fs';
import { isAbsolute, join, relative } from 'node:path';
import { type Evidence, fail, type Locale, type Question } from './fundamentals-audit-gate-core';

export function loadLearning(
  root: string,
  locale: Locale,
): Map<string, { concept: string; reason: string }> {
  const path =
    locale === 'ja'
      ? `${root}/public/fundamentals/content.json`
      : `${root}/public/translations/${locale}/fundamentals/content.json`;
  const value = JSON.parse(readFileSync(path, 'utf8')) as { units?: { questions?: Question[] }[] };
  return new Map(
    (value.units ?? []).flatMap((unit) =>
      (unit.questions ?? []).flatMap((question) =>
        question.learning?.concept.trim() && question.learning.reason.trim()
          ? [[question.id, question.learning] as const]
          : [],
      ),
    ),
  );
}

export function questionSha(question: Question): string {
  return createHash('sha256')
    .update(
      JSON.stringify({
        choices: question.choices ?? [],
        correct: question.correct,
        id: question.id,
        learning: question.learning ?? '',
        prompt: question.prompt ?? '',
      }),
    )
    .digest('hex');
}

export function validateEvidenceFile(
  root: string,
  evidence: Evidence,
  question: Question,
  locale: Locale,
): void {
  if (isAbsolute(evidence.evidencePath) || evidence.evidencePath.split('/').includes('..'))
    fail(`${question.id}/${locale}: invalid evidence path`);
  const realRoot = realpathSync(root);
  const realPath = realpathSync(join(root, evidence.evidencePath));
  const rel = relative(realRoot, realPath);
  if (rel.startsWith('..') || isAbsolute(rel))
    fail(`${question.id}/${locale}: evidence path escapes root`);
  const text = readFileSync(realPath, 'utf8');
  if (text.trim().length === 0) fail(`${question.id}/${locale}: empty evidence file`);
  const sections = text.split(/^## /m).filter((part) => part.split('\n', 1)[0].trim() === question.id);
  if (sections.length > 1) fail(`${question.id}/${locale}: duplicate evidence section`);
  const section = sections[0];
  if (!section) fail(`${question.id}/${locale}: missing evidence section`);
  if (
    !new RegExp(`^- locale: ${locale}$`, 'm').test(section) ||
    !new RegExp(`^- revision: ${question.revision}$`, 'm').test(section) ||
    !new RegExp(`^- correct: ${question.correct.join(',')}$`, 'm').test(section) ||
    !new RegExp(`^- asset SHA: ${escapeRegExp(evidence.assetSha256)}$`, 'm').test(section) ||
    !new RegExp(`^- question SHA: ${escapeRegExp(evidence.questionSha256)}$`, 'm').test(section) ||
    !new RegExp(`^- source URLs: ${escapeRegExp(evidence.sourceUrls.join('|'))}$`, 'm').test(section) ||
    !new RegExp(`^- AWS URL: ${escapeRegExp(evidence.awsUrl)}$`, 'm').test(section) ||
    !new RegExp(`^- display URL: ${escapeRegExp(evidence.displayUrl)}$`, 'm').test(section) ||
    !new RegExp(
      `^- display sources: ${escapeRegExp(evidence.displaySources.map((source) => `${source.originalUrl}=>${source.displayUrl}`).join('|'))}$`,
      'm',
    ).test(section) ||
    !new RegExp(`^- support: ${escapeRegExp(evidence.support)}$`, 'm').test(section) ||
    !new RegExp(`^- meaning: ${escapeRegExp(evidence.meaning)}$`, 'm').test(section) ||
    !new RegExp(`^- prompt: ${escapeRegExp(evidence.prompt)}$`, 'm').test(section) ||
    !new RegExp(`^- choices: ${escapeRegExp(evidence.choices)}$`, 'm').test(section) ||
    !new RegExp(`^- explanation: ${escapeRegExp(evidence.explanation)}$`, 'm').test(section) ||
    !new RegExp(`^- answer: ${escapeRegExp(evidence.answer)}$`, 'm').test(section) ||
    !new RegExp(`^- learning: ${escapeRegExp(evidence.learning)}$`, 'm').test(section)
  )
    fail(`${question.id}/${locale}: incomplete evidence section`);
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function validateReviewedMetadata(
  id: string,
  locale: Locale,
  evidence: Evidence,
  learningRequired: boolean,
): void {
  if (
    !/^https:\/\/(?:docs\.aws\.amazon\.com|aws\.amazon\.com|www\.rfc-editor\.org)\/\S+$/.test(
      evidence.awsUrl,
    )
  )
    fail(`${id}/${locale}: missing AWS URL`);
  if (!evidence.awsReachable) fail(`${id}/${locale}: AWS URL was not reached`);
  if (
    evidence.sourceUrls.length < 1 ||
    evidence.sourceUrls.some(
      (url) =>
        !/^https:\/\/(?:www\.rfc-editor\.org|docs\.aws\.amazon\.com|aws\.amazon\.com)\/\S+$/.test(url),
    )
  )
    fail(`${id}/${locale}: missing structured source URLs`);
  if (evidence.meaning !== '確認済み' || evidence.support.trim().length === 0)
    fail(`${id}/${locale}: missing meaning or support evidence`);
  if (
    [evidence.prompt, evidence.choices, evidence.explanation, evidence.answer].some(
      (value) => value !== '確認済み',
    ) ||
    (learningRequired
      ? evidence.learning !== '確認済み'
      : !['確認済み', 'not_applicable'].includes(evidence.learning))
  )
    fail(`${id}/${locale}: incomplete reviewed evidence`);
}
