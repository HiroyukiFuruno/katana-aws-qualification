import { expect, test } from 'bun:test';
import type { ProgressRpcClient } from '../src/progress';
import { MemberQualificationProgress } from '../src/qualificationLearning/memberProgress';
import { memoryStorage } from './qualification-member-progress-fixture';

const record = (
  courseId: unknown,
  unitId: unknown,
  answers: Record<string, unknown>,
  revision: number,
) => ({
  courseId,
  unitId,
  progress: { reached: [], answers },
  revision,
});

test('member unsubmitted selections use the normal answer CAS and reload intact', async () => {
  const disk = memoryStorage();
  let answers: Record<string, unknown> = {};
  const client: ProgressRpcClient = {
    async rpc(name, args) {
      if (name === 'initialize_learning_state') return 3;
      if (name === 'save_qualification_progress') {
        const patch = args.p_patch as {
          answer: { questionId: string; selected: string[]; submitted: boolean; signature: string };
        };
        answers = {
          [patch.answer.questionId]: {
            selected: patch.answer.selected,
            submitted: patch.answer.submitted,
            signature: patch.answer.signature,
            revision: 1,
          },
        };
      }
      return record(args.p_course_id, args.p_unit_id, answers, Object.keys(answers).length ? 1 : 0);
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
  const saved = await progress.saveAnswer(
    'saa-c03',
    'secure-architecture',
    'question_1',
    ['b'],
    false,
    'v1-0000000000000000',
    0,
  );
  expect(saved.progress.answers.question_1).toMatchObject({ selected: ['b'], submitted: false });
  expect(await progress.pending()).toHaveLength(0);
  const reloaded = new MemberQualificationProgress({
    client,
    storage: disk,
    userId: 'member-a',
    isCurrent: () => true,
  });
  await reloaded.initialize();
  expect(
    (await reloaded.load('saa-c03', 'secure-architecture')).progress.answers.question_1,
  ).toMatchObject({ selected: ['b'], submitted: false });
});
