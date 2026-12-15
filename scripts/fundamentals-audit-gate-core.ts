import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

export const LOCALES = ['ja', 'en', 'de', 'es', 'fr', 'it', 'ko', 'pt', 'zh-CN', 'zh-TW'] as const;
export type Locale = (typeof LOCALES)[number];
export type Question = {
  id: string;
  revision: number;
  correct: string[];
  unitId: string;
  prompt?: string;
  choices?: { id: string; text: string; explanation?: string }[];
  source?: { label: string; url: string };
  references?: { label: string; url: string }[];
  learning?: { concept: string; reason: string };
};
export type Unit = {
  unitId: string;
  order: number;
  checkpointIds: string[];
  finalQuestionIds: string[];
  contentHash: string;
  contentVersion: string;
};
export type Asset = {
  unit: { id: string; order: number };
  contentHash: string;
  contentVersion: string;
  checkpoints: Question[];
  finalQuestions: Question[];
};
export type Evidence = {
  status: 'reviewed' | 'partial' | 'pending';
  evidencePath: string;
  evidenceSha256: string;
  assetPath: string;
  assetSha256: string;
  revision: number;
  correct: string[];
  awsUrl: string;
  displayUrl: string;
  displaySources: { originalUrl: string; displayUrl: string }[];
  sourceUrls: string[];
  awsReachable: boolean;
  support: string;
  meaning: string;
  prompt: string;
  choices: string;
  explanation: string;
  answer: string;
  learning: string;
  questionSha256: string;
};
export type AuditLedger = {
  deliveryRevision: string;
  assets: Record<
    Locale,
    { index: string; indexSha256: string; units: Record<string, { path: string; sha256: string }> }
  >;
  entries: Record<
    string,
    {
      unitId: string;
      revision: number;
      correct: string[];
      awsUrl: string;
      locales: Record<Locale, Evidence>;
    }
  >;
};
export function fail(message: string): never {
  throw new Error(message);
}
export function json<T>(path: string): T {
  return JSON.parse(readFileSync(path, 'utf8')) as T;
}
export function sha(path: string): string {
  return createHash('sha256').update(readFileSync(path)).digest('hex');
}
export function required<T>(value: T | undefined, message: string): T {
  return value ?? fail(message);
}
export function questions(asset: Asset): Question[] {
  return [...asset.checkpoints, ...asset.finalQuestions];
}
export function checkHash(path: string, expected: string, label: string): void {
  if (sha(path) !== expected) fail(`${label}: file SHA-256 mismatch`);
}
export function validateAsset(asset: Asset, entry: Unit, label: string): Question[] {
  if (
    asset.unit.id !== entry.unitId ||
    asset.unit.order !== entry.order ||
    asset.contentHash !== entry.contentHash ||
    asset.contentVersion !== entry.contentVersion
  )
    fail(`${label}: unit metadata mismatch`);
  const actual = questions(asset);
  const checkpointIds = asset.checkpoints.map((question) => question.id);
  const finalIds = asset.finalQuestions.map((question) => question.id);
  if (
    actual.length === 0 ||
    actual.length !== entry.checkpointIds.length + entry.finalQuestionIds.length ||
    checkpointIds.length !== entry.checkpointIds.length ||
    finalIds.length !== entry.finalQuestionIds.length ||
    !same(checkpointIds, entry.checkpointIds) ||
    !same(finalIds, entry.finalQuestionIds) ||
    new Set(actual.map((question) => question.id)).size !== actual.length ||
    actual.some((question) => {
      const choices = question.choices;
      return (
        question.unitId !== entry.unitId ||
        !Number.isInteger(question.revision) ||
        question.revision < 1 ||
        question.correct.length === 0 ||
        !question.prompt?.trim() ||
        !choices?.length ||
        new Set(choices.map((choice) => choice.id)).size !== choices.length ||
        question.correct.some((id) => !choices?.some((choice) => choice.id === id)) ||
        choices.some((choice) => !choice.text.trim() || !choice.explanation?.trim())
      );
    })
  )
    fail(`${label}: invalid question sequence`);
  return actual;
}
export function same(left: string[], right: string[]): boolean {
  return JSON.stringify(left) === JSON.stringify(right);
}
export const auditResult = (total: number, reviewed: number, sourceUnits: number) => ({
  total,
  reviewed,
  pending: total - reviewed,
  sourceUnits,
});
