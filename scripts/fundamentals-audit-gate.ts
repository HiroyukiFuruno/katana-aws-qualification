import { join } from 'node:path';
import { loadLearning } from './fundamentals-audit-evidence';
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
import { requireAuditComplete, validateAuditEntries } from './fundamentals-audit-validation';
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
  if (Object.keys(ledger.entries).length === 0) fail('audit ledger entries must not be empty');
  const reviewed = validateAuditEntries(root, ledger, expected, localeQuestions, finalQuestionIds);
  if (requireComplete) requireAuditComplete(Object.keys(ledger.entries).length, expected.size, reviewed);
  return auditResult(expected.size, reviewed, units.length);
}
