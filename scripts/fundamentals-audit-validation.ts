import { join } from 'node:path';
import { questionAdditionalSources } from '../src/questionAdditionalSources';
import { sourceDocumentationUrl } from '../src/sourceDocumentationUrl';
import {
  questionSha,
  validateEvidenceFile,
  validateReviewedMetadata,
} from './fundamentals-audit-evidence';
import {
  type AuditLedger,
  checkHash,
  fail,
  LOCALES,
  type Locale,
  type Question,
  required,
} from './fundamentals-audit-gate-core';

export function requireEvidenceStatus(value: string, id: string, locale: string): void {
  if (value !== 'reviewed' && value !== 'partial' && value !== 'pending')
    fail(`${id}/${locale}: unknown evidence status ${value}`);
}
export function requireAuditComplete(entryCount: number, expected: number, reviewed: number): void {
  if (entryCount !== expected || reviewed !== expected)
    fail(`audit incomplete: ${reviewed}/${expected}`);
}

function questionSourceUrls(question: Question): string[] {
  return [
    question.source?.url,
    ...(question.references ?? []).map((source) => source.url),
    ...questionAdditionalSources(question).map((source) => source.url),
  ].filter((url): url is string => Boolean(url));
}
function officialSourceUrls(question: Question): string[] {
  return questionSourceUrls(question).filter((url) =>
    /^https:\/\/(?:www\.rfc-editor\.org|docs\.aws\.amazon\.com|aws\.amazon\.com)\//.test(url),
  );
}
export function validateAuditEntries(
  root: string,
  ledger: AuditLedger,
  expected: Map<string, Question>,
  localeQuestions: Map<Locale, Map<string, Question>>,
  finalQuestionIds: Set<string>,
): number {
  let reviewed = 0;
  for (const [id, entry] of Object.entries(ledger.entries)) {
    const question = required(expected.get(id), `unknown question: ${id}`);
    if (
      entry.unitId !== question.unitId ||
      entry.revision !== question.revision ||
      JSON.stringify(entry.correct) !== JSON.stringify(question.correct)
    )
      fail(`${id}: evidence metadata mismatch`);
    if (!question.source?.url || entry.awsUrl !== question.source.url)
      fail(`${id}: ledger AWS URL does not match delivery source`);
    for (const locale of LOCALES) {
      const evidence = required(entry.locales[locale], `${id}: missing ${locale} evidence`);
      requireEvidenceStatus(evidence.status, id, locale);
      if (evidence.awsUrl !== entry.awsUrl) fail(`${id}/${locale}: AWS URL ledger mismatch`);
      const localizedQuestion = required(
        localeQuestions.get(locale)?.get(id),
        `${id}/${locale}: missing localized question`,
      );
      if (localizedQuestion.source?.url !== evidence.awsUrl)
        fail(`${id}/${locale}: localized delivery source mismatch`);
      const expectedDisplayUrl = sourceDocumentationUrl(evidence.awsUrl);
      if (evidence.displayUrl !== expectedDisplayUrl) fail(`${id}/${locale}: display URL mismatch`);
      const expectedDisplaySources = questionSourceUrls(localizedQuestion).map((url) => ({
        originalUrl: url,
        displayUrl: sourceDocumentationUrl(url),
      }));
      if (JSON.stringify(evidence.displaySources) !== JSON.stringify(expectedDisplaySources))
        fail(`${id}/${locale}: display sources mismatch`);
      for (const sourceUrl of officialSourceUrls(localizedQuestion))
        if (!evidence.sourceUrls.includes(sourceUrl))
          fail(`${id}/${locale}: missing displayed source URL ${sourceUrl}`);
      const assetRecord = required(
        ledger.assets[locale].units[question.unitId],
        `${id}/${locale}: missing asset hash`,
      );
      if (evidence.assetPath !== assetRecord.path || evidence.assetSha256 !== assetRecord.sha256)
        fail(`${id}/${locale}: evidence asset binding mismatch`);
      if (evidence.status === 'reviewed') {
        if (evidence.evidencePath.length === 0 || /^\//.test(evidence.evidencePath))
          fail(`${id}/${locale}: missing evidence file`);
        validateEvidenceFile(root, evidence, question, locale);
        checkHash(
          join(root, evidence.evidencePath),
          evidence.evidenceSha256,
          `${id}/${locale} evidence`,
        );
        if (evidence.questionSha256 !== questionSha(localizedQuestion))
          fail(`${id}/${locale}: question digest mismatch`);
      }
      if (
        evidence.revision !== question.revision ||
        JSON.stringify(evidence.correct) !== JSON.stringify(question.correct)
      )
        fail(`${id}/${locale}: evidence answer metadata mismatch`);
      if (evidence.status === 'reviewed')
        validateReviewedMetadata(id, locale, evidence, finalQuestionIds.has(question.id));
    }
    if (Object.values(entry.locales).every((evidence) => evidence.status === 'reviewed')) reviewed += 1;
  }
  return reviewed;
}
