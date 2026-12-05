import { expect, test } from 'bun:test';
import { ProgressApiError } from '../src/progress/api';
import {
  QualificationOperationGenerationMismatchError,
  qualificationOperationOutboxKey,
} from '../src/qualificationLearning/memberOutbox';
import { MemberQualificationProgress } from '../src/qualificationLearning/memberProgress';
import {
  memoryStorage,
  qualificationClient,
  qualificationRecord,
} from './qualification-member-progress-fixture';

const state = (reached: string[] = [], answers: Record<string, unknown> = {}, revision = 0) =>
  qualificationRecord('saa-c03', 'unit', reached, revision, answers);
const client = (record = state(), onSave?: (args: Record<string, unknown>) => void) =>
  qualificationClient((name, args) => {
    if (name === 'load_qualification_progress') return record;
    onSave?.(args);
    return record;
  }, 3);

test('position and answer use JSONB patches and return latest progress', async () => {
  const calls: Record<string, unknown>[] = [];
  const progress = new MemberQualificationProgress({
    client: client(state(), (args) => calls.push(args)),
    storage: memoryStorage(),
    userId: 'member-a',
    isCurrent: () => true,
  });
  await progress.initialize();
  await progress.savePosition('saa-c03', 'unit', 'paragraph:one');
  await progress.saveAnswer('saa-c03', 'unit', 'q1', ['a'], true, 'v1-0123456789abcdef', 0);
  expect(calls[0]).toMatchObject({ p_patch: { reached: ['paragraph:one'] }, p_expected_generation: 3 });
  expect(calls[1]).toMatchObject({ p_patch: { answer: { questionId: 'q1', expectedRevision: 0 } } });
  expect(calls[0]).not.toHaveProperty('p_snapshot');
});

test('different questions remain pending independently after one send fails', async () => {
  let saves = 0;
  const progress = new MemberQualificationProgress({
    client: client(state(), () => {
      saves += 1;
      if (saves === 2) throw new Error('offline');
    }),
    storage: memoryStorage(),
    userId: 'member-a',
    isCurrent: () => true,
  });
  await progress.initialize();
  await expect(
    progress.saveAnswer('saa-c03', 'unit', 'q1', ['a'], true, 'v1-0123456789abcdef', 0),
  ).resolves.toBeTruthy();
  await expect(
    progress.saveAnswer('saa-c03', 'unit', 'q2', ['b'], true, 'v1-0123456789abcdef', 0),
  ).rejects.toThrow('offline');
  expect(
    (await progress.pending()).map((item) => item.operation === 'answer' && item.questionId),
  ).toEqual(['q2']);
});

test('snapshot keeps only the later conflicting answer pending after an earlier answer succeeds', async () => {
  let saves = 0;
  const progress = new MemberQualificationProgress({
    client: client(state(), () => {
      saves += 1;
      if (saves >= 2) throw new ProgressApiError(412, 'PT412');
    }),
    storage: memoryStorage(),
    userId: 'member-a',
    isCurrent: () => true,
  });
  await progress.initialize();
  await expect(
    progress.save(
      'saa-c03',
      'unit',
      {
        stepId: '',
        responses: {
          q1: { selected: ['a'], submitted: true, signature: 'v1-0123456789abcdef' },
          q2: { selected: ['b'], submitted: true, signature: 'v1-0123456789abcdef' },
        },
      },
      0,
    ),
  ).rejects.toMatchObject({ code: 'PT412' });
  expect(
    (await progress.pending()).map((item) => item.operation === 'answer' && item.questionId),
  ).toEqual(['q2']);
  const recovered = await progress.load('saa-c03', 'unit');
  expect(recovered.pendingConflict).toEqual({ operation: 'answer', questionId: 'q2' });
});

test('owner change is rejected while preserving the unsent operation', async () => {
  let current = true;
  const progress = new MemberQualificationProgress({
    client: client(),
    storage: memoryStorage(),
    userId: 'member-a',
    isCurrent: () => current,
  });
  await progress.initialize();
  current = false;
  await expect(progress.savePosition('saa-c03', 'unit', 'paragraph:one')).rejects.toThrow(
    'Progress owner changed.',
  );
  current = true;
  expect(await progress.pending()).toHaveLength(1);
});

test('a reset generation ignores old operations and accepts new answers', async () => {
  const disk = memoryStorage();
  const old = new MemberQualificationProgress({
    client: {
      ...client(),
      async rpc(name) {
        if (name === 'initialize_learning_state') return 3;
        throw new Error('offline');
      },
    },
    storage: disk,
    userId: 'member-a',
    isCurrent: () => true,
  });
  await old.initialize();
  await expect(old.savePosition('saa-c03', 'unit', 'paragraph:one')).rejects.toThrow('offline');
  const next = new MemberQualificationProgress({
    client: {
      ...client(),
      async rpc(name, _args) {
        if (name === 'initialize_learning_state') return 4;
        return state([], {}, 1);
      },
    },
    storage: disk,
    userId: 'member-a',
    isCurrent: () => true,
  });
  await next.initialize();
  expect(await next.pending()).toEqual([]);
  await expect(
    next.saveAnswer('saa-c03', 'unit', 'q2', ['b'], true, 'v1-0123456789abcdef', 0),
  ).resolves.toBeTruthy();
  disk.setItem(
    qualificationOperationOutboxKey('member-a'),
    JSON.stringify({ version: 1, generation: 5, operations: [] }),
  );
  await expect(next.pending()).rejects.toBeInstanceOf(QualificationOperationGenerationMismatchError);
});
