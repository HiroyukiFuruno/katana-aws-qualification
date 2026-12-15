import { join } from 'node:path';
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
    for (const locale of LOCALES) {
      const evidence = required(entry.locales[locale], `${id}: missing ${locale} evidence`);
      requireEvidenceStatus(evidence.status, id, locale);
      if (evidence.awsUrl !== entry.awsUrl) fail(`${id}/${locale}: AWS URL ledger mismatch`);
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
        const localizedQuestion = required(
          localeQuestions.get(locale)?.get(id),
          `${id}/${locale}: missing localized question`,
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
