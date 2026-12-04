import { expect, test } from 'bun:test';
import { MemberQualificationProgress } from '../src/qualificationLearning/memberProgress';
import {
  memoryStorage,
  qualificationClient,
  qualificationRecord,
} from './qualification-member-progress-fixture';

const record = (courseId: unknown, unitId: unknown, reached: string[], revision: number) =>
  qualificationRecord(courseId, unitId, reached, revision);

test('late receipt is followed by a current read so another terminal update is not lost', async () => {
  const disk = memoryStorage();
  let serverReached = ['paragraph:intro:p1'];
  let serverRevision = 0;
  let saves = 0;
  const client = qualificationClient((name, args) => {
    if (name === 'save_qualification_progress') {
      saves++;
      if (saves === 1) {
        serverReached = (args.p_patch as { reached: string[] }).reached;
        serverRevision = 1;
        throw new TypeError('response lost after commit');
      }
      return record(args.p_course_id, args.p_unit_id, ['paragraph:intro:p1'], 1);
    }
    return record(args.p_course_id, args.p_unit_id, serverReached, serverRevision);
  });
  const progress = new MemberQualificationProgress({
    client,
    storage: disk,
    userId: 'member-a',
    isCurrent: () => true,
  });
  await progress.initialize();
  await expect(progress.savePosition('saa-c03', 'unit', 'paragraph:intro:p1')).rejects.toThrow();
  serverReached = ['paragraph:intro:p2'];
  serverRevision = 2;
  const result = await progress.savePosition('saa-c03', 'unit', 'paragraph:intro:p1');
  expect(result.progress.reached).toEqual(['paragraph:intro:p2']);
  expect(result.revision).toBe(2);
  expect(await progress.pending()).toHaveLength(0);
});
