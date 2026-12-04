import { expect, test } from 'bun:test';
import { ProgressApiError } from '../src/progress/api';
import { MemberQualificationProgress } from '../src/qualificationLearning/memberProgress';
import {
  memoryStorage,
  qualificationClient,
  qualificationRecord,
} from './qualification-member-progress-fixture';

const client = qualificationClient((name, args) => {
  if (name === 'save_qualification_progress') throw new ProgressApiError(409, 'PT412');
  return qualificationRecord(args.p_course_id, args.p_unit_id, [], 1);
});
const create = () =>
  new MemberQualificationProgress({
    client,
    storage: memoryStorage(),
    userId: 'member-a',
    isCurrent: () => true,
  });

test('discardAndLoad removes only the conflicted answer in the same unit', async () => {
  const progress = create();
  await progress.initialize();
  await expect(
    progress.saveAnswer('saa-c03', 'one', 'q1', [], false, 'v1-0000000000000000', 0),
  ).rejects.toMatchObject({ code: 'PT412' });
  await expect(
    progress.saveAnswer('saa-c03', 'one', 'q2', [], false, 'v1-0000000000000000', 0),
  ).rejects.toMatchObject({ code: 'PT412' });
  await progress.discardAndLoad('saa-c03', 'one', { operation: 'answer', questionId: 'q1' });
  expect((await progress.pending()).map((item) => item.questionId)).toEqual(['q2']);
});

test('discardAndLoad preserves answers when resolving a position conflict', async () => {
  const progress = create();
  await progress.initialize();
  await expect(progress.savePosition('saa-c03', 'one', 'paragraph:one:p1')).rejects.toMatchObject({
    code: 'PT412',
  });
  await expect(
    progress.saveAnswer('saa-c03', 'one', 'q1', [], false, 'v1-0000000000000000', 0),
  ).rejects.toMatchObject({ code: 'PT412' });
  await progress.discardAndLoad('saa-c03', 'one', {
    operation: 'position',
    reachedId: 'paragraph:one:p1',
  });
  expect((await progress.pending()).map((item) => item.operation)).toEqual(['answer']);
});

test('discardAndLoad rejects an ambiguous target at runtime', async () => {
  const progress = create();
  await progress.initialize();
  await expect(progress.discardAndLoad('saa-c03', 'one', {} as never)).rejects.toThrow(
    'Invalid qualification discard target.',
  );
});
