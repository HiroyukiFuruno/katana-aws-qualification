import { strict as assert } from 'node:assert';
import type { GuestFinalSource } from '../src/fundamentals/state/types';
import { databaseQuery } from './verify-guest-import-production-catalog-fixture.ts';

type StoredQuestionRef = {
  position: number;
  questionId: string;
  revision: number;
  sourceVersion: string;
};

export function assertFinalQuestionOrder(
  userId: string,
  sessionId: string,
  expected: GuestFinalSource['questionOrder'],
) {
  const stored = JSON.parse(
    databaseQuery(
      `select question_order from public.fundamentals_final_sessions where session_id = '${sessionId}' and user_id = '${userId}'`,
    ),
  ) as StoredQuestionRef[];
  const expectedIdentity = expected.map(({ position, questionId, revision, sourceVersion }) => ({
    position,
    questionId,
    revision,
    sourceVersion,
  }));
  const actualIdentity = stored.map(({ position, questionId, revision, sourceVersion }) => ({
    position,
    questionId,
    revision,
    sourceVersion,
  }));
  assert.equal(actualIdentity.length, expectedIdentity.length);
  for (const [index, question] of expectedIdentity.entries()) {
    assert.deepEqual(actualIdentity[index], question);
  }
}

export function assertFinalResponseAndCursor(userId: string, sessionId: string, selected: string[]) {
  const stored = JSON.parse(
    databaseQuery(
      `select jsonb_build_object('responses', responses, 'position', position) from public.fundamentals_final_sessions where session_id = '${sessionId}' and user_id = '${userId}'`,
    ),
  ) as { responses: Record<string, { selected: string[] }>; position: number };
  assert.deepEqual(stored.responses['1'].selected, selected);
  assert.equal(stored.position, 3);
}
