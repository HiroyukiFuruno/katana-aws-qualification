import { useEffect, useMemo, useRef } from 'react';
import { useProgress } from '../progress/ProgressProvider';
import { GuestQualificationProgress } from './guestProgress';
import { MemberQualificationProgress } from './memberProgress';
import { progressResponses } from './memberProgressRpcCodec';
import type { QualificationConflictTarget, QualificationRepository } from './useQualificationProgress';

type Repository = QualificationRepository & { dispose(): void };
type MemberRecord = Awaited<ReturnType<MemberQualificationProgress['load']>>;

function toQualificationRecord(record: MemberRecord) {
  return {
    revision: record.revision,
    progress: progressResponses(record.progress),
    reached: record.progress.reached,
    answerRevisions: Object.fromEntries(
      Object.entries(record.progress.answers).map(([id, answer]) => [id, answer.revision]),
    ),
    pendingConflict: record.pendingConflict,
  };
}

export function useQualificationRepository(courseId: string, unitId: string) {
  const progress = useProgress();
  const store = progress.store;
  const current = useRef(store);
  current.current = store;
  const access = useRef(progress.migrationAccess);
  access.current = progress.migrationAccess;
  const repository = useMemo(() => {
    if (!store) return null;
    const owner = store.getSnapshot().owner;
    if (owner.kind === 'guest') {
      const guest = new GuestQualificationProgress(localStorage, () => current.current === store);
      return {
        load: () => guest.load(courseId, unitId),
        save: (revision, value) => guest.save(courseId, unitId, revision, value),
        discardAndLoad: (_target?: QualificationConflictTarget) =>
          guest.discardAndLoad(courseId, unitId),
        dispose: () => guest.dispose(),
      } satisfies Repository;
    }
    const member = access.current();
    if (!member || member.owner.userId !== owner.userId) return null;
    const client = new MemberQualificationProgress({
      client: member.client,
      storage: localStorage,
      userId: owner.userId,
      isCurrent: () => current.current === store && member.isCurrent(),
    });
    return {
      async load() {
        await client.initialize();
        const record = await client.load(courseId, unitId);
        return { ...toQualificationRecord(record), generation: client.getGeneration() };
      },
      async save(revision, value) {
        const record = await client.save(courseId, unitId, value, revision);
        return { ...toQualificationRecord(record), generation: client.getGeneration() };
      },
      async savePosition(reachedId: string) {
        const record = await client.savePosition(courseId, unitId, reachedId);
        return { ...toQualificationRecord(record), generation: client.getGeneration() };
      },
      async saveAnswer(
        questionId: string,
        selected: string[],
        submitted: boolean,
        signature: string,
        expectedRevision: number,
      ) {
        const record = await client.saveAnswer(
          courseId,
          unitId,
          questionId,
          selected,
          submitted,
          signature,
          expectedRevision,
        );
        return { ...toQualificationRecord(record), generation: client.getGeneration() };
      },
      async discardAndLoad(target?: QualificationConflictTarget) {
        if (!target) throw new Error('Qualification conflict target is required.');
        const record = await client.discardAndLoad(courseId, unitId, target);
        return { ...toQualificationRecord(record), generation: client.getGeneration() };
      },
      getGeneration: () => client.getGeneration(),
      async retryPending(target: QualificationConflictTarget) {
        const record = await client.retryPending(courseId, unitId, target);
        return { ...toQualificationRecord(record), generation: client.getGeneration() };
      },
      dispose() {},
    } satisfies Repository;
  }, [store, courseId, unitId]);
  useEffect(() => () => repository?.dispose(), [repository]);
  return { repository, status: progress.status, retry: progress.retry };
}
