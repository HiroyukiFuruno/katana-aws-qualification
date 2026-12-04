import { expect, test } from 'bun:test';
import { ProgressApiError } from '../src/progress/api';
import { MemberQualificationProgress } from '../src/qualificationLearning/memberProgress';
import {
  memoryStorage,
  qualificationClient,
  qualificationRecord,
} from './qualification-member-progress-fixture';

const record = (courseId: unknown, unitId: unknown, reached: string[], revision: number) =>
  qualificationRecord(courseId, unitId, reached, revision);
function recoveryClient(read: 'record' | 'error') {
  return qualificationClient((name, args) => {
    if (name === 'save_qualification_progress') throw new ProgressApiError(409, 'PT412');
    if (read === 'error') throw new Error('read failed');
    return record(args.p_course_id, args.p_unit_id, ['paragraph:two:p1'], 3);
  });
}

test('CAS conflict can discard only one unit and load it while another unit remains pending', async () => {
  const progress = new MemberQualificationProgress({
    client: recoveryClient('record'),
    storage: memoryStorage(),
    userId: 'member-a',
    isCurrent: () => true,
  });
  await progress.initialize();
  await expect(progress.savePosition('saa-c03', 'one', 'paragraph:one:p1')).rejects.toMatchObject({
    code: 'PT412',
  });
  await expect(progress.savePosition('saa-c03', 'two', 'paragraph:two:p1')).rejects.toMatchObject({
    code: 'PT412',
  });
  const loaded = await progress.discardAndLoad('saa-c03', 'one', {
    operation: 'position',
    reachedId: 'paragraph:one:p1',
  });
  expect(loaded.progress.reached).toEqual(['paragraph:two:p1']);
  expect((await progress.pending()).map((item) => item.unitId)).toEqual(['two']);
});

test('failed current read keeps the conflicted pending write', async () => {
  const progress = new MemberQualificationProgress({
    client: recoveryClient('error'),
    storage: memoryStorage(),
    userId: 'member-a',
    isCurrent: () => true,
  });
  await progress.initialize();
  await expect(progress.savePosition('saa-c03', 'one', 'paragraph:one:p1')).rejects.toMatchObject({
    code: 'PT412',
  });
  await expect(
    progress.discardAndLoad('saa-c03', 'one', {
      operation: 'position',
      reachedId: 'paragraph:one:p1',
    }),
  ).rejects.toThrow('read failed');
  expect(await progress.pending()).toHaveLength(1);
});

test('owner change during current read keeps the conflicted pending write', async () => {
  let current = true;
  let releaseRead!: () => void;
  const readStarted = new Promise<void>((resolve) => {
    releaseRead = resolve;
  });
  const client: ProgressRpcClient = {
    async rpc(name, args) {
      if (name === 'initialize_learning_state') return 1;
      if (name === 'save_qualification_progress') throw new ProgressApiError(409, 'PT412');
      await readStarted;
      return record(args.p_course_id, args.p_unit_id, ['paragraph:one:p1'], 2);
    },
    async select() {
      return [];
    },
  };
  const progress = new MemberQualificationProgress({
    client,
    storage: memoryStorage(),
    userId: 'member-a',
    isCurrent: () => current,
  });
  await progress.initialize();
  await expect(progress.savePosition('saa-c03', 'one', 'paragraph:one:p1')).rejects.toMatchObject({
    code: 'PT412',
  });
  const pendingRead = progress.discardAndLoad('saa-c03', 'one', {
    operation: 'position',
    reachedId: 'paragraph:one:p1',
  });
  await Promise.resolve();
  current = false;
  releaseRead();
  await expect(pendingRead).rejects.toThrow('Progress owner changed.');
  expect(await progress.pending()).toHaveLength(1);
});
