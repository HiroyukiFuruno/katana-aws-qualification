import { expect, test } from 'bun:test';
import type { ProgressRpcClient } from '../src/progress';
import { ProgressApiError } from '../src/progress/api';
import { MemberQualificationProgress } from '../src/qualificationLearning/memberProgress';
import { memoryStorage } from './qualification-member-progress-fixture';

const empty = (courseId: unknown, unitId: unknown, revision = 0) => ({
  courseId,
  unitId,
  progress: { reached: [], answers: {} },
  revision,
});
test('member qualification progress uses JSONB patch and course/unit isolated RPC arguments', async () => {
  const disk = memoryStorage();
  const calls: Array<{ name: string; args: Record<string, unknown> }> = [];
  const client: ProgressRpcClient = {
    async rpc(name, args) {
      calls.push({ name, args });
      if (name === 'initialize_learning_state') return 3;
      if (name === 'save_qualification_progress')
        return {
          ...empty(args.p_course_id, args.p_unit_id, 1),
          progress: { reached: ['paragraph:intro:p1'], answers: {} },
        };
      return {
        ...empty(args.p_course_id, args.p_unit_id),
        progress: { reached: ['paragraph:intro:p1'], answers: {} },
      };
    },
    async select() {
      return [];
    },
  };
  const progress = new MemberQualificationProgress({
    client,
    storage: disk,
    userId: 'member-a',
    isCurrent: () => true,
  });
  await progress.initialize();
  const loaded = await progress.savePosition('saa-c03', 'secure-architecture', 'paragraph:intro:p1');
  expect(loaded.progress.reached).toEqual(['paragraph:intro:p1']);
  expect(calls.find(({ name }) => name === 'save_qualification_progress')?.args).toMatchObject({
    p_expected_generation: 3,
    p_course_id: 'saa-c03',
    p_unit_id: 'secure-architecture',
    p_patch: { reached: ['paragraph:intro:p1'] },
  });
  expect(calls.find(({ name }) => name === 'save_qualification_progress')?.args).not.toHaveProperty(
    'p_snapshot',
  );
});

test('ambiguous save remains in outbox and retries with the same request id', async () => {
  const disk = memoryStorage();
  let attempts = 0;
  const requestIds: unknown[] = [];
  const client: ProgressRpcClient = {
    async rpc(name, args) {
      if (name === 'initialize_learning_state') return 1;
      if (name === 'save_qualification_progress') {
        attempts++;
        requestIds.push(args.p_request_id);
        if (attempts === 1) throw new TypeError('network');
        return {
          ...empty(args.p_course_id, args.p_unit_id, 1),
          progress: { reached: ['paragraph:intro:p1'], answers: {} },
        };
      }
      return empty(args.p_course_id, args.p_unit_id);
    },
    async select() {
      return [];
    },
  };
  const progress = new MemberQualificationProgress({
    client,
    storage: disk,
    userId: 'member-a',
    isCurrent: () => true,
  });
  await progress.initialize();
  await expect(progress.savePosition('saa-c03', 'unit', 'paragraph:intro:p1')).rejects.toThrow();
  expect(await progress.pending()).toHaveLength(1);
  await progress.load('saa-c03', 'unit');
  expect(attempts).toBe(2);
  expect(requestIds[0]).toBe(requestIds[1]);
  expect(await progress.pending()).toHaveLength(0);
});

test('owner changes and CAS conflicts preserve pending writes', async () => {
  const disk = memoryStorage();
  let current = true;
  const client: ProgressRpcClient = {
    async rpc(name) {
      if (name === 'initialize_learning_state') return 1;
      throw new ProgressApiError(409, 'PT412');
    },
    async select() {
      return [];
    },
  };
  const progress = new MemberQualificationProgress({
    client,
    storage: disk,
    userId: 'member-b',
    isCurrent: () => current,
  });
  await progress.initialize();
  await expect(
    progress.saveAnswer('clf-c02', 'unit', 'question_1', [], false, 'v1-0000000000000000', 0),
  ).rejects.toMatchObject({ code: 'PT412' });
  expect(await progress.pending()).toHaveLength(1);
  current = false;
  await expect(progress.load('clf-c02', 'unit')).rejects.toThrow('Progress owner changed.');
});
