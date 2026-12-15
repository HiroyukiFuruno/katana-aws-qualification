import { expect, test } from 'bun:test';
import networkingBasics from '../public/fundamentals/delivery/networking-basics.json';
import compatibility from '../src/fundamentals/delivery/compatibleAnswers.json';
import { legacyLessonRecord } from '../src/fundamentals/delivery/legacyRecordAsset';
import { compatibleLessonSelections } from '../src/fundamentals/state/compatibleSelections';
import { lessonQuestionRef } from '../src/fundamentals/state/grade';
import type { GuestLessonStorage } from '../src/fundamentals/state/guestStorage';

test('10fa selects c2b first for guest and member draft/checkpoint state', async () => {
  const mapping = compatibility.units.find(
    (item) =>
      item.unitId === 'fundamentals.networking-basics' &&
      item.contentVersion === networkingBasics.contentVersion,
  );
  if (!mapping) throw new Error('Missing networking compatibility mapping');
  const records = await Promise.all(
    mapping.previous.map((version) => legacyLessonRecord(mapping.unitId, version)),
  );
  if (records.some((record) => !record)) throw new Error('Missing networking history');
  const [c2b, a54, sevenF] = records as NonNullable<(typeof records)[number]>[];
  const checkpoint = c2b.checkpoints[0];
  const final = c2b.finalQuestions[0];
  const source = (record: typeof c2b, selected: string[]) => ({
    unitId: mapping.unitId,
    contentVersion: record.contentVersion,
    checkpointReceipts: [
      {
        stepId: checkpoint.id,
        receiptId: record.contentVersion,
        questionRef: lessonQuestionRef(checkpoint),
        selected,
        answeredAt: '2026-12-16T00:00:00.000Z',
        durationMs: 1,
      },
    ],
    activeFinal: {
      sessionId: record.contentVersion,
      startedAt: '2026-12-16T00:00:00.000Z',
      position: 0,
      questionOrder: [{ ...lessonQuestionRef(final), position: 0 }],
      responses: {
        '0': {
          questionRef: lessonQuestionRef(final),
          selected,
          selectedAt: '2026-12-16T00:00:00.000Z',
          durationMs: 1,
        },
      },
    },
  });
  const sources = new Map([
    [c2b.contentVersion, source(c2b, ['A'])],
    [a54.contentVersion, source(a54, ['B'])],
    [sevenF.contentVersion, source(sevenF, ['C'])],
  ]);
  const guest = {
    hasSource: () => true,
    read: (record: typeof c2b) => sources.get(record.contentVersion),
  } as unknown as GuestLessonStorage;
  const guestSelections = await compatibleLessonSelections({ current: networkingBasics, guest });
  expect(guestSelections[checkpoint.id]).toEqual(['A']);
  expect(guestSelections[final.id]).toEqual(['A']);
  const member = {
    load: async (record: typeof c2b) => {
      const active = sources.get(record.contentVersion)?.activeFinal;
      if (!active) throw new Error('Missing member draft');
      return {
        unitId: mapping.unitId,
        contentVersion: record.contentVersion,
        progress: {
          completedSlideIds: [],
          completedCheckpointIds: [],
          furthestPlanPosition: 0,
          resumeStage: 'final' as const,
          resumeStepId: null,
          activeFinalSessionId: active.sessionId,
          passedFinalSessionId: null,
          passedAt: null,
          revision: 0,
        },
        sessions: [
          {
            sessionId: active.sessionId,
            position: 0,
            state: 'draft' as const,
            responses: active.responses,
            score: null,
            requiredScore: 1,
            passed: null,
            submittedAt: null,
            revision: 0,
          },
        ],
      };
    },
    checkpointSelection: async (record: typeof c2b) =>
      sources.get(record.contentVersion)?.checkpointReceipts[0]?.selected,
  };
  const memberSelections = await compatibleLessonSelections({
    current: networkingBasics,
    guest: null,
    member,
  });
  expect(memberSelections[checkpoint.id]).toEqual(['A']);
  expect(memberSelections[final.id]).toEqual(['A']);
});
