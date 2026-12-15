import { join } from 'node:path';
import {
  loadLearning,
  questionSha,
  validateEvidenceFile,
  validateReviewedMetadata,
} from './fundamentals-audit-evidence';
import {
  type Asset,
  type AuditLedger,
  auditResult,
  checkHash,
  fail,
  json,
  LOCALES,
  type Question,
  questions,
  required,
  same,
  type Unit,
  validateAsset,
} from './fundamentals-audit-gate-core';
export function checkFundamentalsAudit(root: string, ledger: AuditLedger, requireComplete = true) {
  const base = join(root, 'public/fundamentals/delivery');
  const indexPath = join(base, 'index.json');
  const index = json<{ schemaVersion: number; units: Unit[] }>(indexPath);
  if (index.schemaVersion !== 1 || index.units.length !== 12)
    fail('delivery index must contain exactly 12 units');
  const units = [...index.units].sort((a, b) => a.order - b.order);
  const finalQuestionIds = new Set(units.flatMap((unit) => unit.finalQuestionIds));
  if (units.some((unit, i) => unit.order !== i + 1)) fail('unit order must be 1..12');
  if (ledger.deliveryRevision.length === 0) fail('missing delivery revision');
  const sourceQuestions = new Map<string, Question>();
  const localeQuestions = new Map(LOCALES.map((locale) => [locale, new Map<string, Question>()]));
  const learningByLocale = new Map(LOCALES.map((locale) => [locale, loadLearning(root, locale)]));
  for (const locale of LOCALES) {
    const record = required(ledger.assets[locale], `${locale}: missing asset ledger`);
    const localeRoot =
      locale === 'ja'
        ? join(root, 'public/fundamentals/delivery')
        : join(root, `public/translations/${locale}/fundamentals/delivery`);
    const localeIndex = join(localeRoot, 'index.json');
    if (
      record.index !==
      (locale === 'ja'
        ? 'public/fundamentals/delivery/index.json'
        : `public/translations/${locale}/fundamentals/delivery/index.json`)
    )
      fail(`${locale}: invalid index path`);
    checkHash(localeIndex, record.indexSha256, `${locale} index`);
    const localizedIndex = json<{ units: Unit[] }>(localeIndex);
    if (localizedIndex.units.length !== 12) fail(`${locale}: index unit count mismatch`);
    const localizedUnits = new Map(localizedIndex.units.map((unit) => [unit.unitId, unit]));
    for (const entry of units) {
      const localizedEntry = required(
        localizedUnits.get(entry.unitId),
        `${locale}: missing index unit ${entry.unitId}`,
      );
      if (
        localizedEntry.order !== entry.order ||
        localizedEntry.contentHash !== entry.contentHash ||
        localizedEntry.contentVersion !== entry.contentVersion ||
        !same(localizedEntry.checkpointIds, entry.checkpointIds) ||
        !same(localizedEntry.finalQuestionIds, entry.finalQuestionIds)
      )
        fail(`${locale} ${entry.unitId}: index metadata mismatch`);
      const assetRecord = required(record.units[entry.unitId], `${locale}: missing ${entry.unitId}`);
      const slug = entry.unitId.replace(/^fundamentals\./, '');
      const expectedPath =
        locale === 'ja'
          ? `public/fundamentals/delivery/${slug}.json`
          : `public/translations/${locale}/fundamentals/delivery/${slug}.json`;
      if (assetRecord.path !== expectedPath) fail(`${locale} ${entry.unitId}: invalid path`);
      const asset = json<Asset>(join(root, assetRecord.path));
      checkHash(join(root, assetRecord.path), assetRecord.sha256, `${locale} ${entry.unitId}`);
      const actual = validateAsset(asset, entry, `${locale} ${entry.unitId}`);
      for (const question of actual) {
        const learning = learningByLocale.get(locale)?.get(question.id);
        if (finalQuestionIds.has(question.id) && !learning)
          fail(`${locale} ${question.id}: missing learning source`);
        if (locale === 'ja' && sourceQuestions.has(question.id))
          fail(`${locale} ${question.id}: duplicate question ID across units`);
        localeQuestions.get(locale)?.set(question.id, { ...question, learning });
        const sourceQuestion = sourceQuestions.get(question.id);
        if (locale === 'ja') sourceQuestions.set(question.id, question);
        else if (
          !sourceQuestion ||
          question.revision !== sourceQuestion.revision ||
          JSON.stringify(question.correct) !== JSON.stringify(sourceQuestion.correct)
        )
          fail(`${locale} ${question.id}: question metadata mismatch`);
      }
    }
  }
  const expected = new Map<string, Question>();
  for (const unit of units) {
    const asset = json<Asset>(join(base, `${unit.unitId.replace(/^fundamentals\./, '')}.json`));
    for (const question of questions(asset)) expected.set(question.id, question);
  }
  if (expected.size === 0) fail('source questions are empty');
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
  if (requireComplete && Object.keys(ledger.entries).length !== expected.size)
    fail(`audit incomplete: ${reviewed}/${expected.size}`);
  if (requireComplete && reviewed !== expected.size)
    fail(`audit incomplete: ${reviewed}/${expected.size}`);
  return auditResult(expected.size, reviewed, units.length);
}
