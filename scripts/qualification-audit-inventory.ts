import { sourceLocaleOf } from '../src/questionSourceLocale';

export type InventoryQuestion = { id: string; revision: number };
export type InventoryBank = {
  path: string;
  questions: readonly InventoryQuestion[];
  scope?: 'issue-239-original' | 'current-raw' | 'catalog-active' | 'catalog-archive';
};
export type AuditLedger = {
  course: string;
  bank: string;
  assets?: Record<string, { path: string; sha256: string }>;
  entries: readonly { id: string; revision?: number; status: string }[];
  validatedSnapshot?: readonly InventoryQuestion[];
};

export type InventoryInput = {
  rawBanks: readonly InventoryBank[];
  catalogActivePaths: readonly string[];
  catalogArchivePaths: readonly string[];
  originalScope?: { files: number; records: number; paths: readonly string[] };
  ledgers?: readonly AuditLedger[];
};

const key = (question: InventoryQuestion) => `${question.id}@${question.revision}`;
const assert = (condition: unknown, message: string): asserts condition => {
  if (!condition) throw new Error(message);
};

export function buildQualificationInventory(input: InventoryInput) {
  const banks = new Map<string, InventoryBank>();
  for (const bank of input.rawBanks) {
    assert(!banks.has(bank.path), `duplicate bank path: ${bank.path}`);
    const keys = new Set<string>();
    for (const question of bank.questions) {
      assert(
        question.id.length > 0 && Number.isSafeInteger(question.revision) && question.revision > 0,
        `invalid question identity in ${bank.path}`,
      );
      assert(!keys.has(key(question)), `duplicate questionKey ${key(question)} in ${bank.path}`);
      keys.add(key(question));
    }
    banks.set(bank.path, bank);
  }
  assert(
    input.originalScope === undefined || input.originalScope.files === 42,
    'Issue #239 original file baseline must remain 42',
  );
  assert(
    input.originalScope === undefined || input.originalScope.records === 5158,
    'Issue #239 original record baseline must remain 5158',
  );
  for (const path of input.originalScope?.paths ?? []) {
    assert(banks.has(path), `Issue #239 original path missing from current raw inventory: ${path}`);
  }
  assert(
    input.originalScope === undefined || input.originalScope.paths.length === input.originalScope.files,
    'Issue #239 original manifest file count does not match paths',
  );
  assert(
    input.originalScope === undefined ||
      new Set(input.originalScope.paths).size === input.originalScope.paths.length,
    'Issue #239 original manifest contains duplicate paths',
  );
  for (const path of [...input.catalogActivePaths, ...input.catalogArchivePaths]) {
    assert(banks.has(path), `catalog path missing from raw banks: ${path}`);
  }
  const active = new Set(
    input.catalogActivePaths.flatMap((path) => [...(banks.get(path)?.questions ?? [])].map(key)),
  );
  const archive = new Set(
    input.catalogArchivePaths.flatMap((path) => [...(banks.get(path)?.questions ?? [])].map(key)),
  );
  const duplicatePaths = [...new Set([...active].filter((questionKey) => archive.has(questionKey)))];
  const ledgerResults = (input.ledgers ?? []).map((ledger) => {
    const sourceLocale = sourceLocaleOf(`courses/${ledger.course}/${ledger.bank}.json`);
    const sourceAsset = ledger.assets?.[sourceLocale];
    const assetPath = sourceAsset?.path?.replace(/^public\//, '');
    assert(assetPath, `ledger ${ledger.course}/${ledger.bank} has no ${sourceLocale} asset`);
    assert(
      sourceAsset?.sha256,
      `ledger ${ledger.course}/${ledger.bank} has no ${sourceLocale} asset hash`,
    );
    const bank = banks.get(assetPath);
    assert(bank, `ledger asset is not in inventory: ${assetPath}`);
    assert(
      assetPath.startsWith(`courses/${ledger.course}/`),
      `ledger course/path mismatch: ${ledger.course}/${assetPath}`,
    );
    assert(
      assetPath.replace(/^courses\/[^/]+\//, '').replace(/\.json$/, '') === ledger.bank,
      `ledger bank/path mismatch: ${ledger.bank}/${assetPath}`,
    );
    const auditedQuestions = ledger.validatedSnapshot ?? bank.questions;
    const byId = new Map<string, InventoryQuestion[]>();
    for (const question of auditedQuestions)
      byId.set(question.id, [...(byId.get(question.id) ?? []), question]);
    const reviewed = new Set<string>();
    const entries = new Set<string>();
    for (const entry of ledger.entries) {
      assert(
        ['reviewed', 'pending', 'partial'].includes(entry.status),
        `unknown ledger status: ${entry.status}`,
      );
      const entryKey = `${entry.id}@${entry.revision ?? '?'}`;
      assert(!entries.has(entryKey), `duplicate ledger entry: ${entryKey}`);
      entries.add(entryKey);
      if (entry.status !== 'reviewed') continue;
      const candidates =
        entry.revision === undefined
          ? (byId.get(entry.id) ?? [])
          : (byId.get(entry.id) ?? []).filter((q) => q.revision === entry.revision);
      assert(
        candidates.length === 1,
        `ledger entry is ambiguous or missing: ${entry.id}@${entry.revision ?? '?'}`,
      );
      reviewed.add(key(candidates[0]));
    }
    const expected = new Set(auditedQuestions.map(key));
    return {
      course: ledger.course,
      bank: ledger.bank,
      expected: expected.size,
      reviewed: reviewed.size,
      pending: expected.size - reviewed.size,
      ...(ledger.validatedSnapshot ? { historical: true } : {}),
    };
  });
  return {
    rawFiles: banks.size,
    rawRecords: [...banks.values()].reduce((sum, bank) => sum + bank.questions.length, 0),
    catalogActive: active.size,
    catalogArchive: archive.size,
    catalogUnion: new Set([...active, ...archive]).size,
    duplicateQuestionKeys: duplicatePaths,
    unreferencedPaths: [...banks.keys()].filter(
      (path) => !input.catalogActivePaths.includes(path) && !input.catalogArchivePaths.includes(path),
    ),
    originalScope: input.originalScope ?? null,
    ledgers: ledgerResults,
  };
}
