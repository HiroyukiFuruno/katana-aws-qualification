import { withHistoryLock } from '../historyLock';
import { qualificationProgressPrefix } from '../learningStorage';
import { type BrowserStorage, canPersistGuestProgress } from '../progress/guest';
import { stableId } from '../progress/migrationCodec';
import type { MemberProgressOwner, ProgressRpcClient } from '../progress/types';
import { type QualificationProgress, readQualificationProgress } from './progressCodec';
import type { ParagraphManifest } from './qualificationManifest';
import { canonicalPosition, paragraphManifestFor, positionKey } from './qualificationPosition';
import { qualificationImportReceipt, sameQualificationJson } from './qualificationTransferCodec';
import type { StudyUnit } from './types';

export type QualificationTransferInput = {
  owner: MemberProgressOwner;
  client: ProgressRpcClient;
  storage: BrowserStorage;
  canonical: StudyUnit;
  manifest?: ParagraphManifest;
  isCurrent: () => boolean;
};
export type QualificationTransferResult =
  | { status: 'skipped'; reason: 'consent' | 'missing' | 'invalid' }
  | {
      status: 'imported' | 'retained';
      courseId: string;
      unitId: string;
      requestId: string;
      revision: number;
      removed: boolean;
      reason?: 'source-changed' | 'generation-changed';
    };
function sourceKey(courseId: string, unitId: string) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(courseId) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(unitId)) {
    throw new Error('Invalid qualification progress identity.');
  }
  return `${qualificationProgressPrefix}${courseId}.${unitId}`;
}
function record(raw: string) {
  const value: unknown = JSON.parse(raw);
  if (!value || typeof value !== 'object' || Array.isArray(value))
    throw new Error('Invalid qualification progress.');
  const row = value as Record<string, unknown>;
  if (
    Object.keys(row).length !== 2 ||
    !Number.isSafeInteger(row.revision) ||
    (row.revision as number) < 1 ||
    !('progress' in row)
  ) {
    throw new Error('Invalid qualification progress.');
  }
  return { revision: row.revision as number, progress: row.progress };
}
function validStepIds(unit: StudyUnit) {
  const ids = new Set(unit.sections.map((section) => section.id));
  for (const section of unit.sections)
    for (let index = 2; index <= section.paragraphs.length; index++) ids.add(`${section.id}/${index}`);
  for (const question of unit.checkpoints) ids.add(`check/${question.id}`);
  return [...ids];
}
function current(input: QualificationTransferInput) {
  if (!input.isCurrent()) throw new Error('Qualification progress owner changed.');
}
async function generation(input: QualificationTransferInput) {
  current(input);
  const value = await input.client.rpc<unknown>('initialize_learning_state', {});
  current(input);
  if (!Number.isSafeInteger(value) || (value as number) < 0)
    throw new Error('Invalid learning generation.');
  return value as number;
}
function retained(
  courseId: string,
  unitId: string,
  requestId: string,
  revision: number,
  reason: 'source-changed' | 'generation-changed',
): QualificationTransferResult {
  return { status: 'retained', courseId, unitId, requestId, revision, removed: false, reason };
}
export async function importGuestQualificationProgress(
  input: QualificationTransferInput,
  courseId: string,
  unitId: string,
): Promise<QualificationTransferResult> {
  const captured = await withHistoryLock(() => {
    current(input);
    if (!canPersistGuestProgress(input.storage))
      return { status: 'skipped', reason: 'consent' } as const;
    const key = sourceKey(courseId, unitId);
    const raw = input.storage.getItem(key);
    if (raw === null) return { status: 'skipped', reason: 'missing' } as const;
    let snapshot: QualificationProgress;
    try {
      const stored = record(raw);
      snapshot = readQualificationProgress(
        stored.progress,
        input.canonical,
        validStepIds(input.canonical),
      );
      if (!sameQualificationJson(stored.progress, snapshot))
        throw new Error('Invalid qualification progress.');
    } catch {
      return { status: 'skipped', reason: 'invalid' } as const;
    }
    return { key, raw, snapshot };
  });
  if (!('key' in captured)) return captured;
  const key = captured.key as string;
  const raw = captured.raw as string;
  const snapshot = captured.snapshot as QualificationProgress;
  const position = canonicalPosition(
    input.canonical,
    snapshot.stepId,
    input.manifest ?? paragraphManifestFor(courseId, unitId),
  );
  if (!position) throw new Error('Qualification progress position is not in the manifest.');
  const expected = { reached: [positionKey(position)], answers: snapshot.responses };
  const expectedGeneration = await generation(input);
  const id = await stableId(`qualification-progress-import-v1:${input.owner.userId}:${key}:${raw}`);
  current(input);
  const saved = await input.client.rpc<unknown>('import_qualification_progress', {
    p_course_id: courseId,
    p_unit_id: unitId,
    p_snapshot: expected,
    p_expected_generation: expectedGeneration,
    p_request_id: id,
  });
  const revision = qualificationImportReceipt(saved, courseId, unitId, expected);
  const afterGeneration = await generation(input);
  return await withHistoryLock(() => {
    current(input);
    if (afterGeneration !== expectedGeneration)
      return retained(courseId, unitId, id, revision, 'generation-changed');
    if (!canPersistGuestProgress(input.storage) || input.storage.getItem(key) !== raw)
      return retained(courseId, unitId, id, revision, 'source-changed');
    input.storage.removeItem(key);
    if (input.storage.getItem(key) !== null)
      throw new Error('Qualification progress removal was not confirmed.');
    return { status: 'imported', courseId, unitId, requestId: id, revision, removed: true };
  });
}
