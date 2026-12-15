import type { Attempt } from '../attempts';
import { recoverAttempt } from './errors';
import type { MemberEvent, MemberProgressRepository } from './member';
import type { PendingEvent } from './retryOutboxStorage';
import type { MemberRetryQueue } from './retryQueue';
import { eventKey } from './retryQueue';
import { flushedEventsFor } from './retryQueueReceipt';
import type { ProgressReadyData, ProgressSnapshot, ProgressStoreInput } from './storeTypes';

type StoredAttempt = Attempt & { certificationId?: unknown; eventId?: unknown };

function attemptIdentity(attempt: Attempt) {
  const event = attempt as StoredAttempt;
  return typeof event.eventId === 'string'
    ? `event:${event.eventId}`
    : eventKey(typeof event.certificationId === 'string' ? event.certificationId : '', attempt);
}

export function scopedFlushed(
  flushed: PendingEvent[],
  questionIds?: ReadonlySet<string>,
  certificationId?: string,
) {
  return questionIds
    ? flushed.filter(
        (item) =>
          questionIds.has(item.attempt.questionId) ||
          (item.certificationId === certificationId && item.attempt.mode === 'exam'),
      )
    : flushed;
}

export function mergeMemberAttempts(
  current: Attempt[],
  flushed: PendingEvent[],
  fresh: MemberEvent[] = [],
) {
  const attempts = new Map(current.map((item) => [attemptIdentity(item), item]));
  for (const event of fresh) attempts.set(attemptIdentity(event), event);
  for (const item of flushed) {
    const event = { ...item.attempt, certificationId: item.certificationId, eventId: item.eventId };
    attempts.set(attemptIdentity(event), event);
  }
  return [...attempts.values()];
}

export function memberAttemptSnapshot(
  snapshot: ProgressSnapshot,
  flushed: PendingEvent[],
  fresh: MemberEvent[] = [],
  questionIds?: ReadonlySet<string>,
  certificationId?: string,
): ProgressReadyData {
  return {
    attempts: mergeMemberAttempts(
      snapshot.attempts,
      scopedFlushed(flushed, questionIds, certificationId),
      fresh,
    ),
    corruptRows: snapshot.corruptRows,
    profile: snapshot.profile,
    profileRevision: snapshot.profileRevision,
  };
}

export function memberAttemptSnapshotForInput(
  snapshot: ProgressSnapshot,
  flushed: PendingEvent[],
  fresh: MemberEvent[],
  input: Pick<ProgressStoreInput, 'historyCertificationId' | 'historyQuestionIds'>,
) {
  return memberAttemptSnapshot(
    snapshot,
    flushed,
    fresh,
    input.historyQuestionIds,
    input.historyCertificationId,
  );
}

export function memberAttemptReceipt(
  error: unknown,
  snapshot: ProgressSnapshot,
  questionIds?: ReadonlySet<string>,
  certificationId?: string,
) {
  const flushed = flushedEventsFor(error);
  return flushed.length
    ? memberAttemptSnapshot(snapshot, flushed, [], questionIds, certificationId)
    : undefined;
}

export function publishMemberAttemptReceipt(
  error: unknown,
  snapshot: ProgressSnapshot,
  ready: (next: ProgressReadyData) => void,
  questionIds?: ReadonlySet<string>,
  certificationId?: string,
) {
  const receipt = memberAttemptReceipt(error, snapshot, questionIds, certificationId);
  if (receipt) ready(receipt);
}

export async function recoverMemberAttempt(
  input: ProgressStoreInput,
  error: unknown,
  queue: MemberRetryQueue | undefined,
  member: MemberProgressRepository | undefined,
  getSnapshot: () => ProgressSnapshot,
  ready: (next: ProgressReadyData) => void,
  failed: (error: 'save') => void,
) {
  const receipt = memberAttemptReceipt(
    error,
    getSnapshot(),
    input.historyQuestionIds,
    input.historyCertificationId,
  );
  if (receipt) ready(receipt);
  await recoverAttempt(input, error, queue, member, failed);
}

export async function retryMemberPending(
  member: MemberProgressRepository | undefined,
  queue: MemberRetryQueue | undefined,
  initialize: () => Promise<ProgressSnapshot>,
  input: ProgressStoreInput,
  getSnapshot: () => ProgressSnapshot,
  ready: (next: ProgressReadyData) => void,
  failed: (error: 'save') => void,
) {
  try {
    const flushed = member && queue ? await queue.flush(member) : [];
    if (flushed.length)
      ready(
        memberAttemptSnapshot(
          getSnapshot(),
          flushed,
          [],
          input.historyQuestionIds,
          input.historyCertificationId,
        ),
      );
    await initialize();
  } catch (error) {
    await recoverMemberAttempt(input, error, queue, member, getSnapshot, ready, failed);
    throw error;
  }
}
