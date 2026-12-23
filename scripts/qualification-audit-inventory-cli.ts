import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { studyCourses } from '../src/certifications.ts';
import { checkAuditEvidence, type Ledger } from './audit-evidence';
import {
  type AuditLedger,
  buildQualificationInventory,
  type InventoryBank,
  type InventoryQuestion,
} from './qualification-audit-inventory';

const listJson = (root: string, directory: string): string[] =>
  readdirSync(join(root, directory), { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return listJson(root, path);
    return entry.name.endsWith('.json') ? [path] : [];
  });
const sha256 = (path: string) => createHash('sha256').update(readFileSync(path)).digest('hex');
type OriginalScope = {
  files: number;
  records: number;
  paths: string[];
  sourceRecordCounts: Record<string, number>;
  sourceQuestionKeys: Record<string, string[]>;
};
export function compareOriginalScope(scope: OriginalScope, banks: readonly InventoryBank[]) {
  const byPath = new Map(banks.map((bank) => [bank.path, bank]));
  const missingPaths = scope.paths.filter((path) => !byPath.has(path));
  const missingIds: string[] = [];
  const addedIds: string[] = [];
  const revisionChanges: string[] = [];
  for (const path of scope.paths) {
    const bank = byPath.get(path);
    if (!bank) continue;
    const expected = new Map<string, string[]>();
    for (const key of scope.sourceQuestionKeys[path] ?? []) {
      const [id, revision] = key.split('@');
      expected.set(id, [...(expected.get(id) ?? []), revision]);
    }
    const current = new Map<string, string[]>();
    for (const question of bank.questions) {
      current.set(question.id, [...(current.get(question.id) ?? []), String(question.revision)]);
    }
    for (const [id, revisions] of expected) {
      if (!current.has(id)) missingIds.push(`${path}:${id}`);
      else if (JSON.stringify(current.get(id)?.sort()) !== JSON.stringify(revisions.sort()))
        revisionChanges.push(`${path}:${id}`);
    }
    for (const id of current.keys()) if (!expected.has(id)) addedIds.push(`${path}:${id}`);
  }
  return {
    missingPaths,
    missingIds,
    addedIds,
    revisionChanges,
    passed:
      scope.paths.length === scope.files &&
      new Set(scope.paths).size === scope.paths.length &&
      missingPaths.length === 0 &&
      missingIds.length === 0 &&
      scope.paths.reduce((sum, path) => sum + (byPath.get(path)?.questions.length ?? 0), 0) >=
        scope.records &&
      Object.values(scope.sourceRecordCounts).reduce((a, b) => a + b, 0) === scope.records &&
      Object.entries(scope.sourceRecordCounts).every(
        ([path, count]) => scope.sourceQuestionKeys[path]?.length === count,
      ) &&
      new Set(Object.keys(scope.sourceRecordCounts)).size === scope.paths.length &&
      scope.paths.every((path) => path in scope.sourceRecordCounts && path in scope.sourceQuestionKeys),
  };
}
export function duplicateKeysByScope(paths: readonly string[], banks: readonly InventoryBank[]) {
  const byPath = new Map(banks.map((bank) => [bank.path, bank]));
  const keys = new Map<string, string[]>();
  for (const path of paths) {
    for (const question of byPath.get(path)?.questions ?? []) {
      const questionKey = `${question.id}@${question.revision}`;
      keys.set(questionKey, [...(keys.get(questionKey) ?? []), path]);
    }
  }
  return Object.fromEntries([...keys].filter(([, pathsForKey]) => pathsForKey.length > 1));
}
export function loadQualificationInventory(root: string) {
  const publicRoot = join(root, 'public');
  const originalScope = JSON.parse(
    readFileSync(join(root, 'docs/reviews/20261216-issue-239-original-scope.json'), 'utf8'),
  ) as OriginalScope;
  const rawBanks: InventoryBank[] = listJson(publicRoot, 'courses').flatMap((path) => {
    const value: unknown = JSON.parse(readFileSync(join(publicRoot, path), 'utf8'));
    return Array.isArray(value)
      ? [{ path, questions: value as InventoryQuestion[], scope: 'current-raw' as const }]
      : [];
  });
  const courses = studyCourses.flatMap(({ course }) => (course ? [course] : []));
  const catalogActivePaths = [
    ...new Set(courses.flatMap((course) => [course.mock, ...course.practice.map(({ path }) => path)])),
  ];
  const catalogArchivePaths = [...new Set(courses.flatMap((course) => course.archives))];
  const ledgers: AuditLedger[] = listJson(root, 'docs/reviews').flatMap((path) => {
    if (!path.endsWith('ledger.json')) return [];
    const value = JSON.parse(readFileSync(join(root, path), 'utf8')) as Partial<Ledger>;
    if (path.includes('fundamentals-audit')) return [];
    if (
      typeof value.course !== 'string' ||
      typeof value.bank !== 'string' ||
      !Array.isArray(value.entries)
    ) {
      throw new Error(`invalid ledger shape: ${path}`);
    }
    const { snapshotQuestions } = checkAuditEvidence(root, value as Ledger);
    return [{ ...(value as Ledger), validatedSnapshot: snapshotQuestions } satisfies AuditLedger];
  });
  const result = buildQualificationInventory({
    rawBanks,
    catalogActivePaths,
    catalogArchivePaths,
    originalScope,
    ledgers,
  });
  const originalBaseline = compareOriginalScope(originalScope, rawBanks);
  const catalogScopeDuplicates = {
    active: duplicateKeysByScope(catalogActivePaths, rawBanks),
    archive: duplicateKeysByScope(catalogArchivePaths, rawBanks),
  };
  return {
    ...result,
    originalBaseline,
    catalogScopeDuplicates,
    hashes: Object.fromEntries(rawBanks.map(({ path }) => [path, sha256(join(publicRoot, path))])),
  };
}
export function assertQualificationInventoryCheck(
  baseline: { passed: boolean },
  duplicates: { active: Record<string, unknown>; archive: Record<string, unknown> },
) {
  if (!baseline.passed) throw new Error('Issue #239 original scope mismatch');
  if (Object.values(duplicates).some((scope) => Object.keys(scope).length > 0))
    throw new Error('catalog scope duplicate question keys');
}
if (import.meta.main) {
  const check = process.argv.includes('--check');
  const rootArgument = process.argv.slice(2).find((argument) => argument !== '--check');
  const result = loadQualificationInventory(resolve(rootArgument ?? process.cwd()));
  if (check) {
    assertQualificationInventoryCheck(result.originalBaseline, result.catalogScopeDuplicates);
    console.log('qualification inventory check passed');
  } else {
    console.log(JSON.stringify(result, null, 2));
  }
}
