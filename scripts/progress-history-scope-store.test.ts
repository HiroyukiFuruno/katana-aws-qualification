import { expect, test } from 'bun:test';
import type { PendingEvent } from '../src/progress/retryOutboxStorage';
import { createProgressStore } from '../src/progress/store';
import { memberAttemptSnapshot } from '../src/progress/storeMemberAttempts';
import { initialProgressSnapshot } from '../src/progress/storeTypes';
import { memberEventRow, memoryStorage } from './progress-store-fixture';

const attempt = (questionId: string, mode: 'study' | 'exam' = 'study') => ({
  answeredAt: '2026-12-15T00:00:00.000Z',
  attemptNumber: 1,
  category: 'storage',
  correct: ['a'],
  durationMs: 1,
  isCorrect: true,
  mode,
  priorIncorrectCount: 0,
  questionId,
  questionRevision: 1,
  reviewCorrect: null,
  reward: 1 as const,
  schemaVersion: 1 as const,
  selected: ['a'],
  sourceVersion: '2026-12',
});

test('outbox receipts are scoped by question id, not certification id', () => {
  const flushed: PendingEvent[] = [
    { attempt: attempt('shared-question'), certificationId: 'other-cert', eventId: 'shared' },
    { attempt: attempt('other-question'), certificationId: 'target-cert', eventId: 'other' },
    { attempt: attempt('old-exam-question', 'exam'), certificationId: 'target-cert', eventId: 'exam' },
    {
      attempt: attempt('other-exam-question', 'exam'),
      certificationId: 'other-cert',
      eventId: 'other-exam',
    },
  ];
  const snapshot = initialProgressSnapshot({ kind: 'member', generation: 1, userId: 'member' });
  const result = memberAttemptSnapshot(
    snapshot,
    flushed,
    [],
    new Set(['shared-question']),
    'target-cert',
  );

  expect(result.attempts).toHaveLength(2);
  expect(result.attempts[0]).toMatchObject({
    questionId: 'shared-question',
    certificationId: 'other-cert',
  });
  expect(result.attempts[1]).toMatchObject({
    questionId: 'old-exam-question',
    certificationId: 'target-cert',
    mode: 'exam',
  });
});

test('member initialization requests question scope with certification context for old exams', async () => {
  let receivedArguments: Record<string, unknown> | undefined;
  const store = createProgressStore({
    client: {
      async rpc<T>(name: string, args: Record<string, unknown>) {
        if (name === 'load_roadmap_profile_snapshot_v2') return [] as T;
        if (name === 'load_course_history_v2') {
          receivedArguments = args;
          return [memberEventRow('event-shared')] as T;
        }
        return 7 as T;
      },
      async select() {
        throw new Error('unexpected raw table read');
      },
    },
    historyQuestionIds: new Set(['q-1']),
    historyCertificationId: 'saa-c03',
    isCurrent: () => true,
    owner: { kind: 'member', generation: 1, userId: 'member' },
    storage: memoryStorage(),
  });

  const snapshot = await store.initialize();
  expect(receivedArguments).toEqual({
    p_question_ids: ['q-1'],
    p_certification_id: 'saa-c03',
    p_expected_generation: 7,
  });
  expect(snapshot.attempts[0]).toMatchObject({ certificationId: 'saa-c03', questionId: 'q-1' });
});
