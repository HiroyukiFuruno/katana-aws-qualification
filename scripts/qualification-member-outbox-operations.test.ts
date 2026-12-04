import { expect, test } from 'bun:test';
import {
  MemberQualificationOperationOutbox,
  type QualificationAnswerOperation,
  QualificationOperationGenerationMismatchError,
  QualificationOperationRequestReuseError,
  type QualificationPositionOperation,
  qualificationOperationOutboxKey,
} from '../src/qualificationLearning/memberOutbox';
import {
  enqueueQualificationOperation,
  flushQualificationOperations,
  pendingQualificationOperations,
} from '../src/qualificationLearning/memberOutboxOps';
import { memoryStorage } from './qualification-member-progress-fixture';

const answer: QualificationAnswerOperation = {
  operation: 'answer',
  requestId: '00000000-0000-4000-8000-000000000001',
  courseId: 'saa-c03',
  unitId: 'unit',
  questionId: 'legacy_question_1',
  selectedChoices: ['a'],
  submitted: true,
  questionSignature: 'v1-0123456789abcdef',
  expectedRevision: 0,
};
const position: QualificationPositionOperation = {
  operation: 'position',
  requestId: '00000000-0000-4000-8000-000000000002',
  courseId: 'saa-c03',
  unitId: 'unit',
  reachedId: 'old/paragraph_1',
};
test('problem and position operations are independently targetable and idempotent', async () => {
  const disk = memoryStorage();
  const outbox = new MemberQualificationOperationOutbox(disk, 'member-a');
  const answer2 = {
    ...answer,
    requestId: '00000000-0000-4000-8000-000000000003',
    questionId: 'legacy_question_2',
  };
  await enqueueQualificationOperation(outbox, 4, answer);
  await enqueueQualificationOperation(outbox, 4, answer2);
  await enqueueQualificationOperation(outbox, 4, position);
  await enqueueQualificationOperation(outbox, 4, { ...answer });
  expect(await pendingQualificationOperations(outbox, 4, { questionId: answer.questionId })).toEqual([
    answer,
  ]);
  expect(await pendingQualificationOperations(outbox, 4, { questionId: answer2.questionId })).toEqual([
    answer2,
  ]);
  expect(await pendingQualificationOperations(outbox, 4, { operation: 'position' })).toEqual([position]);
  expect(await pendingQualificationOperations(outbox, 4, { reachedId: position.reachedId })).toEqual([
    position,
  ]);
  await expect(
    enqueueQualificationOperation(outbox, 4, { ...answer, submitted: false }),
  ).rejects.toBeInstanceOf(QualificationOperationRequestReuseError);
});

test('failed send retains the failed operation and successful sends are acknowledged', async () => {
  const outbox = new MemberQualificationOperationOutbox(memoryStorage(), 'member-b');
  await enqueueQualificationOperation(outbox, 1, answer);
  await enqueueQualificationOperation(outbox, 1, position);
  let calls = 0;
  await expect(
    flushQualificationOperations(outbox, 1, async (operation) => {
      calls += 1;
      if (operation.operation === 'position') throw new Error('offline');
    }),
  ).rejects.toThrow('offline');
  expect(calls).toBe(2);
  expect(outbox.pending(1)).toEqual([position]);
  expect(await flushQualificationOperations(outbox, 1, async () => {})).toBe(1);
  expect(outbox.pending(1)).toEqual([]);
});

test('old generations are discarded while future generations remain protected', () => {
  const disk = memoryStorage();
  const outbox = new MemberQualificationOperationOutbox(disk, 'member-c');
  outbox.enqueue(7, answer);
  expect(outbox.pending(8)).toEqual([]);
  expect(disk.values.has(qualificationOperationOutboxKey('member-c'))).toBe(true);
  outbox.enqueue(9, answer);
  expect(() => outbox.pending(8)).toThrow(QualificationOperationGenerationMismatchError);
  expect(outbox.pending(9)).toEqual([answer]);
  disk.setItem(
    qualificationOperationOutboxKey('member-c'),
    JSON.stringify({
      version: 1,
      generation: 7,
      operations: [{ ...answer, token: 'must-not-leak' }],
    }),
  );
  expect(() => outbox.pending(7)).toThrow('Invalid qualification operation outbox.');
  expect(disk.values.has(qualificationOperationOutboxKey('member-c'))).toBe(true);
});

test('old-generation cleanup does not remove a newer tab write', () => {
  const oldRaw = JSON.stringify({ version: 1, generation: 7, operations: [answer] });
  const newRaw = JSON.stringify({ version: 1, generation: 9, operations: [position] });
  let reads = 0;
  let stored = oldRaw;
  const storage = {
    getItem: () => (reads++ === 0 ? oldRaw : stored),
    setItem: (_key: string, value: string) => {
      stored = value;
    },
    removeItem: () => {
      stored = '';
    },
  };
  const outbox = new MemberQualificationOperationOutbox(storage, 'member-race');
  stored = newRaw;
  expect(outbox.pending(8)).toEqual([]);
  expect(stored).toBe(newRaw);
});
