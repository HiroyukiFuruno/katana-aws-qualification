import { type BrowserStorage, canPersistGuestProgress } from '../progress/guest.ts';
import type { ProgressRpcClient } from '../progress/types.ts';
import {
  type QualificationProgressRecord,
  type QualificationServerProgress,
  validQualificationProgressRecord,
} from './memberProgressRpcCodec.ts';
import type { QualificationProgress } from './progressCodec.ts';
import {
  type QualificationJapaneseResolver,
  qualificationKeyIdentity,
  readGuestQualificationRecord,
} from './qualificationExportValidation.ts';

export type { QualificationJapaneseResolver } from './qualificationExportValidation.ts';
export type QualificationExportRecord = {
  courseId: string;
  unitId: string;
  revision: number;
  progress: QualificationProgress | QualificationServerProgress;
};
export type QualificationExportResult = { text: string; count: number };
export type QualificationExportOptions = {
  owner: 'guest' | 'member';
  isCurrent: () => boolean;
  storage?: BrowserStorage;
  client?: ProgressRpcClient;
  expectedGeneration?: number;
  resolveJapanese?: QualificationJapaneseResolver;
};

const invalid = (message = 'Invalid qualification progress export.'): never => {
  throw new Error(message);
};
const current = (check: () => boolean) => {
  if (!check()) throw new Error('Progress owner changed.');
};

async function readRecords(options: QualificationExportOptions): Promise<QualificationExportRecord[]> {
  const resolve =
    options.resolveJapanese ??
    (() => invalid('Qualification export requires a Japanese content resolver.'));
  current(options.isCurrent);
  if (options.owner === 'guest') {
    const storage = options.storage;
    if (!storage || !canPersistGuestProgress(storage)) return [];
    if (typeof storage.key !== 'function' || typeof storage.length !== 'number')
      invalid('Guest progress storage cannot be enumerated.');
    const records: QualificationExportRecord[] = [],
      length = storage.length as number;
    for (let index = 0; index < length; index += 1) {
      const key = storage.key?.(index),
        ids = key && qualificationKeyIdentity(key);
      if (!ids) continue;
      const value = readGuestQualificationRecord(
        storage.getItem(key),
        resolve,
        ids.courseId,
        ids.unitId,
      );
      if (value) records.push(value);
    }
    current(options.isCurrent);
    return records;
  }
  const client = options.client ?? invalid('Member export requires a valid generation and RPC client.'),
    generation = options.expectedGeneration;
  if (typeof generation !== 'number' || !Number.isSafeInteger(generation) || generation < 0)
    invalid('Member export requires a valid generation and RPC client.');
  const result = await client.rpc<unknown>('export_qualification_progress', {
    p_expected_generation: generation,
  });
  current(options.isCurrent);
  if (!Array.isArray(result)) invalid();
  return (result as unknown[]).map((value: unknown) => {
    if (!value || typeof value !== 'object' || Array.isArray(value)) invalid();
    const item = value as Record<string, unknown> & {
      courseId: string;
      unitId: string;
      revision: number;
    };
    if (
      typeof item.courseId !== 'string' ||
      typeof item.unitId !== 'string' ||
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.courseId) ||
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.unitId) ||
      typeof item.revision !== 'number' ||
      !Number.isSafeInteger(item.revision) ||
      item.revision < 0
    )
      invalid();
    if (!validQualificationProgressRecord(item, item.courseId, item.unitId)) invalid();
    const valid = item as QualificationProgressRecord;
    return {
      courseId: item.courseId,
      unitId: item.unitId,
      revision: item.revision,
      progress: {
        reached: [...valid.progress.reached],
        answers: Object.fromEntries(
          Object.entries(valid.progress.answers).map(([questionId, answer]) => [
            questionId,
            {
              selected: [...answer.selected],
              submitted: answer.submitted,
              signature: answer.signature,
              revision: answer.revision,
            },
          ]),
        ),
      },
    };
  });
}

export async function exportQualificationProgress(
  options: QualificationExportOptions,
): Promise<QualificationExportResult> {
  const records = (await readRecords(options)).sort((left, right) =>
    `${left.courseId}.${left.unitId}`.localeCompare(`${right.courseId}.${right.unitId}`),
  );
  const text = records
    .map(({ courseId, unitId, revision, progress }) =>
      JSON.stringify({
        schema: 'kaq.qualification-progress',
        version: 1,
        courseId,
        unitId,
        revision,
        progress,
      }),
    )
    .join('\n');
  return { text: text ? `${text}\n` : '', count: records.length };
}
