import { expect, test } from 'bun:test';
import {
  type AppliedServiceLessonSchema,
  appliedServiceLessonRecordKey,
  decodeAppliedServiceLessonRecord,
  encodeAppliedServiceLessonRecord,
} from '../src/applied/serviceLessons/record';

const schema = {
  questions: [
    { actionIds: ['use-role', 'make-public'], id: 'private-access', reasonIds: ['least-privilege'] },
    { actionIds: ['remove-marker'], id: 'restore-version', reasonIds: ['versioning'] },
  ],
  stepIds: ['intro', 'private-access', 'recovery'],
} satisfies AppliedServiceLessonSchema;

test('scopes service lesson keys by guest or authenticated member and stable lesson ID', () => {
  expect(appliedServiceLessonRecordKey('amazon-s3', { kind: 'guest' })).toBe(
    'katana.applied-slides.v1.service.guest.amazon-s3',
  );
  expect(appliedServiceLessonRecordKey('amazon-s3', { kind: 'member', userId: 'member/a' })).toBe(
    'katana.applied-slides.v1.service.member.member%2Fa.amazon-s3',
  );
  expect(() => appliedServiceLessonRecordKey('', { kind: 'guest' })).toThrow('lessonId');
  expect(() => appliedServiceLessonRecordKey('amazon-s3', { kind: 'member', userId: '' })).toThrow(
    'userId',
  );
});

test('round-trips progress and submitted action/reason pairs without a persisted completion flag', () => {
  const encoded = encodeAppliedServiceLessonRecord(
    {
      answers: {
        'private-access': { actionId: 'use-role', reasonId: 'least-privilege' },
        'restore-version': { actionId: 'remove-marker', reasonId: 'versioning' },
      },
      stepId: 'recovery',
    },
    schema,
  );

  expect(JSON.parse(encoded)).not.toHaveProperty('completed');
  expect(decodeAppliedServiceLessonRecord(encoded, schema)).toEqual({
    answers: {
      'private-access': { actionId: 'use-role', reasonId: 'least-privilege' },
      'restore-version': { actionId: 'remove-marker', reasonId: 'versioning' },
    },
    stepId: 'recovery',
  });
});

test('keeps valid fields while discarding obsolete steps, questions, and answer alternatives', () => {
  const decoded = decodeAppliedServiceLessonRecord(
    JSON.stringify({
      answers: {
        'private-access': { actionId: 'use-role', reasonId: 'least-privilege' },
        obsolete: { actionId: 'old-action', reasonId: 'old-reason' },
        'restore-version': { actionId: 'remove-marker', reasonId: 'obsolete-reason' },
      },
      pastAnswers: [
        { obsolete: { actionId: 'old-action', reasonId: 'old-reason' } },
        {
          'private-access': { actionId: 'make-public', reasonId: 'least-privilege' },
          'restore-version': { actionId: 'remove-marker', reasonId: 'obsolete-reason' },
        },
      ],
      completed: true,
      stepId: 'removed-step',
    }),
    schema,
  );

  expect(decoded).toEqual({
    answers: { 'private-access': { actionId: 'use-role', reasonId: 'least-privilege' } },
    pastAnswers: [{ 'private-access': { actionId: 'make-public', reasonId: 'least-privilege' } }],
    stepId: 'intro',
  });
});

test('rejects malformed serialized input and invalid writes', () => {
  expect(decodeAppliedServiceLessonRecord('{', schema)).toBeUndefined();
  expect(decodeAppliedServiceLessonRecord(JSON.stringify([]), schema)).toBeUndefined();
  expect(() =>
    encodeAppliedServiceLessonRecord(
      {
        answers: { 'private-access': { actionId: 'make-public', reasonId: 'least-privilege' } },
        stepId: 'missing',
      },
      schema,
    ),
  ).toThrow('stepId');
});
