import { describe, expect, test } from 'bun:test';
import {
  decodeQualificationProgress,
  encodeQualificationProgress,
  type QualificationProgress,
  readQualificationProgress,
  studyCheckpointSignature,
} from '../src/qualificationLearning/progressCodec.ts';
import type { StudyUnit } from '../src/qualificationLearning/types.ts';

const unit: Pick<StudyUnit, 'checkpoints'> = {
  checkpoints: [
    {
      id: 'q-1',
      prompt: 'どの境界を保護しますか？',
      choices: [
        { id: 'a', text: '公開', explanation: '認証なし' },
        { id: 'b', text: '認証', explanation: '利用者を確認する' },
      ],
      correct: ['b'],
    },
  ],
};
const steps = ['intro', 'check/q-1'];
const saved: QualificationProgress = {
  stepId: 'check/q-1',
  responses: {
    'q-1': {
      selected: ['b'],
      submitted: true,
      signature: studyCheckpointSignature(unit.checkpoints[0]),
    },
  },
};

describe('qualification progress codec', () => {
  test('round-trips the storage shape without course or unit identifiers', () => {
    expect(readQualificationProgress(encodeQualificationProgress(saved), unit, steps)).toEqual(saved);
  });

  test('rejects malformed top-level data and falls back to the first step', () => {
    expect(() => decodeQualificationProgress({ stepId: 'intro' }, unit, steps)).toThrow();
    expect(decodeQualificationProgress({ stepId: 'removed', responses: {} }, unit, steps).stepId).toBe(
      'intro',
    );
    expect(
      decodeQualificationProgress({ stepId: 'section/2', responses: {} }, unit, ['intro', 'section'])
        .stepId,
    ).toBe('section');
  });

  test('discards unknown questions, choices, duplicates, and stale signatures', () => {
    const result = decodeQualificationProgress(
      {
        stepId: 'check/q-1',
        responses: {
          ...saved.responses,
          unknown: saved.responses['q-1'],
          duplicate: { ...saved.responses['q-1'], selected: ['b', 'b'] },
          stale: { ...saved.responses['q-1'], signature: 'v1-old' },
          invalidChoice: { ...saved.responses['q-1'], selected: ['z'] },
        },
      },
      unit,
      steps,
    );
    expect(Object.keys(result.responses)).toEqual(['q-1']);
    for (const invalid of [
      { ...saved.responses['q-1'], selected: ['b', 'b'] },
      { ...saved.responses['q-1'], selected: ['z'] },
      { ...saved.responses['q-1'], signature: 'v1-old' },
    ]) {
      expect(
        decodeQualificationProgress({ stepId: 'check/q-1', responses: { 'q-1': invalid } }, unit, steps)
          .responses,
      ).toEqual({});
    }
  });

  test('signature changes when source content changes but survives locale-only rendering', () => {
    const translated = {
      ...unit.checkpoints[0],
      prompt: 'Which boundary should be protected?',
      choices: unit.checkpoints[0].choices.map((choice) => ({
        ...choice,
        text: choice.id === 'b' ? 'Authentication' : 'Public',
      })),
    };
    expect(studyCheckpointSignature(unit.checkpoints[0])).toBe(
      studyCheckpointSignature(unit.checkpoints[0]),
    );
    expect(studyCheckpointSignature(translated)).not.toBe(studyCheckpointSignature(unit.checkpoints[0]));
    expect(JSON.stringify(saved)).not.toContain('courseId');
    expect(JSON.stringify(saved)).not.toContain('unitId');
  });
});
