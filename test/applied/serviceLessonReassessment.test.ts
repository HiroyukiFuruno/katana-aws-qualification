import { expect, test } from 'bun:test';
import { restartServiceLessonAssessment } from '../../src/applied/serviceLessons/lessonRestart';
import type { AppliedServiceLessonRecord } from '../../src/applied/serviceLessons/record';

test('starts a new assessment from its first checkpoint and preserves the prior record', () => {
  const original: AppliedServiceLessonRecord = {
    stepId: 'result',
    planAssessmentVersion: 'a'.repeat(64),
    answers: {
      practice: { actionId: 'practice-action', reasonId: 'practice-reason' },
      checkpoint: { actionId: 'old-action', reasonId: 'old-reason' },
      reassessment: { actionId: 'retry-action', reasonId: 'retry-reason' },
    },
    pastAnswers: [{ older: { actionId: 'older-action', reasonId: 'older-reason' } }],
  };

  expect(restartServiceLessonAssessment(original, 'checkpoint')).toEqual({
    stepId: 'check/checkpoint',
    answers: {},
    pastAnswers: [
      { older: { actionId: 'older-action', reasonId: 'older-reason' } },
      {
        practice: { actionId: 'practice-action', reasonId: 'practice-reason' },
        checkpoint: { actionId: 'old-action', reasonId: 'old-reason' },
        reassessment: { actionId: 'retry-action', reasonId: 'retry-reason' },
      },
    ],
  });
});
