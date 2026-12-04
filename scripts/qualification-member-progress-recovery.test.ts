import { expect, test } from 'bun:test';
import { ProgressApiError } from '../src/progress/api';
import { MemberQualificationProgress } from '../src/qualificationLearning/memberProgress';
import {
  memoryStorage,
  qualificationClient,
  qualificationRecord,
} from './qualification-member-progress-fixture';

const empty = (courseId: unknown, unitId: unknown, revision = 0) => ({
  courseId,
  unitId,
  progress: { reached: [], answers: {} },
  revision,
});
const memberProgress = (client: ProgressRpcClient, storage = memoryStorage()) =>
  new MemberQualificationProgress({ client, storage, userId: 'member-a', isCurrent: () => true });

test('retrying the same answer reuses the pending request instead of duplicating it', async () => {
  const disk = memoryStorage();
  let attempts = 0;
  const requestIds: unknown[] = [];
  const client = qualificationClient((name, args) => {
    if (name === 'initialize_learning_state') return 1;
    if (name === 'save_qualification_progress') {
      attempts++;
      requestIds.push(args.p_request_id);
      if (attempts === 1) throw new TypeError('network');
      return { ...empty(args.p_course_id, args.p_unit_id, 1), progress: { reached: [], answers: {} } };
    }
    return empty(args.p_course_id, args.p_unit_id);
  });
  const progress = memberProgress(client, disk);
  await progress.initialize();
  await expect(
    progress.saveAnswer('saa-c03', 'unit', 'question_1', ['a'], true, 'v1-0000000000000000', 0),
  ).rejects.toThrow();
  await progress.saveAnswer('saa-c03', 'unit', 'question_1', ['a'], true, 'v1-0000000000000000', 0);
  expect(requestIds[0]).toBe(requestIds[1]);
  expect(new Set(requestIds).size).toBe(1);
  expect(await progress.pending()).toHaveLength(0);
});

test('replaying an outbox after restart preserves the original unit revision', async () => {
  const disk = memoryStorage();
  const expected: unknown[] = [];
  const record = (courseId: unknown, unitId: unknown, revision: number) =>
    qualificationRecord(courseId, unitId, ['paragraph:intro:p1'], revision);
  const firstClient = qualificationClient((name, args) => {
    if (name === 'load_qualification_progress') return record(args.p_course_id, args.p_unit_id, 7);
    if (name === 'save_qualification_progress') {
      expected.push(args.p_expected_revision);
      throw new TypeError('response lost after commit');
    }
    return record(args.p_course_id, args.p_unit_id, 7);
  });
  const first = memberProgress(firstClient, disk);
  await first.initialize();
  await first.load('saa-c03', 'unit');
  await expect(first.savePosition('saa-c03', 'unit', 'paragraph:intro:p2')).rejects.toThrow();
  const secondClient = qualificationClient((name, args) => {
    if (name === 'save_qualification_progress') {
      expected.push(args.p_expected_revision);
      return record(args.p_course_id, args.p_unit_id, 8);
    }
    return record(args.p_course_id, args.p_unit_id, 8);
  });
  const second = memberProgress(secondClient, disk);
  await second.initialize();
  await second.load('saa-c03', 'unit');
  expect(expected).toEqual([7, 7]);
});

test('follow-up read failure preserves the acknowledged RPC request for retry', async () => {
  const disk = memoryStorage();
  let saveCalls = 0;
  let loadCalls = 0;
  const requestIds: unknown[] = [];
  const client = qualificationClient((name, args) => {
    if (name === 'save_qualification_progress') {
      saveCalls++;
      requestIds.push(args.p_request_id);
      return qualificationRecord(args.p_course_id, args.p_unit_id, [], 1);
    }
    if (name === 'load_qualification_progress') {
      loadCalls++;
      if (loadCalls === 2) throw new TypeError('read response lost');
      return qualificationRecord(args.p_course_id, args.p_unit_id, [], 1);
    }
    return empty(args.p_course_id, args.p_unit_id);
  });
  const progress = memberProgress(client, disk);
  await progress.initialize();
  await progress.load('saa-c03', 'unit');
  await expect(
    progress.saveAnswer('saa-c03', 'unit', 'question_1', ['a'], true, 'v1-0000000000000000', 0),
  ).rejects.toThrow('read response lost');
  await progress.saveAnswer('saa-c03', 'unit', 'question_1', ['a'], true, 'v1-0000000000000000', 0);
  expect(saveCalls).toBe(2);
  expect(requestIds[0]).toBe(requestIds[1]);
  expect(await progress.pending()).toHaveLength(0);
});

test('re-entry exposes a pending same-question conflict instead of failing load', async () => {
  const disk = memoryStorage();
  const client = qualificationClient((name, args) => {
    if (name === 'save_qualification_progress') throw new ProgressApiError(412, 'PT412');
    return empty(args.p_course_id, args.p_unit_id, 2);
  });
  const progress = memberProgress(client, disk);
  await progress.initialize();
  await expect(
    progress.saveAnswer('saa-c03', 'unit', 'question_1', ['a'], true, 'v1-0000000000000000', 0),
  ).rejects.toMatchObject({ code: 'PT412' });
  const reentered = memberProgress(client, disk);
  await reentered.initialize();
  const record = await reentered.load('saa-c03', 'unit');
  expect(record.pendingConflict).toEqual({ operation: 'answer', questionId: 'question_1' });
  expect(await reentered.pending()).toHaveLength(1);
});

test('a conflict for one question does not block an independent question update', async () => {
  const disk = memoryStorage();
  const sent: unknown[] = [];
  const client = qualificationClient((name, args) => {
    if (name === 'save_qualification_progress') {
      sent.push(args.p_patch);
      if ((args.p_patch as { answer: { questionId: string } }).answer.questionId === 'question_1')
        throw new ProgressApiError(412, 'PT412');
      return empty(args.p_course_id, args.p_unit_id, 1);
    }
    return empty(args.p_course_id, args.p_unit_id);
  });
  const progress = memberProgress(client, disk);
  await progress.initialize();
  await expect(
    progress.saveAnswer('saa-c03', 'unit', 'question_1', ['a'], true, 'v1-0000000000000000', 0),
  ).rejects.toMatchObject({ code: 'PT412' });
  await progress.saveAnswer('saa-c03', 'unit', 'question_2', ['b'], true, 'v1-0000000000000000', 0);
  expect(sent).toHaveLength(2);
  expect((sent[1] as { answer: { questionId: string } }).answer.questionId).toBe('question_2');
  expect(await progress.pending()).toHaveLength(1);
});
