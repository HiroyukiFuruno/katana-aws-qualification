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
  realRoot: string,
  evidence: Evidence,
  question: Question,
  locale: Locale,
): void {
  if (isAbsolute(evidence.evidencePath) || evidence.evidencePath.split('/').includes('..'))
    fail(`${question.id}/${locale}: invalid evidence path`);
  const realPath = realpathSync.native(join(realRoot, evidence.evidencePath));
  const rel = relative(realRoot, realPath);
  if (rel.startsWith('..') || isAbsolute(rel))
    fail(`${question.id}/${locale}: evidence path escapes root`);
  const buffer = readFileSync(realPath);
  const text = buffer.toString('utf8');
  if (text.trim().length === 0) fail(`${question.id}/${locale}: empty evidence file`);
  const sections = text.split(/^## /m).filter((part) => part.split('\n', 1)[0].trim() === question.id);
  if (sections.length > 1) fail(`${question.id}/${locale}: duplicate evidence section`);
  const section = sections[0];
  if (!section) fail(`${question.id}/${locale}: missing evidence section`);
  const lines = new Set(section.split(/\r\n|[\n\r\u2028\u2029]/));
  const displaySources = evidence.displaySources
    .map(({ originalUrl, displayUrl }) => `${originalUrl}=>${displayUrl}`)
    .join('|');
  const expected = [
    `- locale: ${locale}`,
    `- revision: ${question.revision}`,
    `- correct: ${question.correct.join(',')}`,
    `- asset SHA: ${evidence.assetSha256}`,
    `- question SHA: ${evidence.questionSha256}`,
    `- source URLs: ${evidence.sourceUrls.join('|')}`,
    `- AWS URL: ${evidence.awsUrl}`,
    `- display URL: ${evidence.displayUrl}`,
    `- display sources: ${displaySources}`,
    `- support: ${evidence.support}`,
    `- meaning: ${evidence.meaning}`,
    `- prompt: ${evidence.prompt}`,
    `- choices: ${evidence.choices}`,
    `- explanation: ${evidence.explanation}`,
    `- answer: ${evidence.answer}`,
    `- learning: ${evidence.learning}`,
  ];
  if (!expected.every((line) => lines.has(line)))
    fail(`${question.id}/${locale}: incomplete evidence section`);
  if (createHash('sha256').update(buffer).digest('hex') !== evidence.evidenceSha256)
    fail(`${question.id}/${locale} evidence: file SHA-256 mismatch`);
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
