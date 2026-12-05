import {
  MemberQualificationOperationOutbox,
  type QualificationDiscardTarget,
  type QualificationOperation,
} from './memberOutbox';
import { discardAndLoadMemberProgress } from './memberProgressDiscard';
import { saveQualificationAnswer, saveQualificationPosition } from './memberProgressOperations';
import {
  initializeQualificationGeneration,
  loadQualificationProgressForUnit,
  pendingQualificationProgress,
} from './memberProgressRecovery';
import { retryPendingQualificationProgress } from './memberProgressRetry';
import {
  type MemberQualificationProgressOptions,
  type QualificationProgressRecord,
  saveQualificationProgress,
} from './memberProgressRpc';
import { progressResponses } from './memberProgressRpcCodec';
import {
  flushMemberQualificationOperations as flushOperations,
  type KnownQualificationProgress,
  type MemberProgressSaveContext,
  saveQualificationSnapshot,
} from './memberProgressSave';
import type { QualificationProgress } from './progressCodec';

export type { MemberQualificationProgressOptions } from './memberProgressRpc';

const key = (courseId: string, unitId: string) => `${courseId}.${unitId}`;
export class MemberQualificationProgress {
  private generation: number | undefined;
  private readonly outbox: MemberQualificationOperationOutbox;
  private readonly known = new Map<string, KnownQualificationProgress>();
  private readonly revisions = new Map<string, number>();
  constructor(private readonly options: MemberQualificationProgressOptions) {
    this.outbox = new MemberQualificationOperationOutbox(options.storage, options.userId);
  }
  private currentGeneration() {
    if (this.generation === undefined) throw new Error('Qualification progress is not initialized.');
    return this.generation;
  }
  getGeneration() {
    return this.generation;
  }
  private remember = (record: QualificationProgressRecord) => {
    this.revisions.set(key(record.courseId, record.unitId), record.revision);
    this.known.set(key(record.courseId, record.unitId), {
      progress: progressResponses(record.progress),
      reached: new Set(record.progress.reached),
      revisions: Object.fromEntries(
        Object.entries(record.progress.answers).map(([id, value]) => [id, value.revision]),
      ),
    });
    return record;
  };
  private context(): MemberProgressSaveContext {
    return {
      outbox: this.outbox,
      generation: () => this.currentGeneration(),
      isCurrent: this.options.isCurrent,
      loadClient: this.options.client,
      known: this.known,
      revisions: this.revisions,
      send: (operation) => this.send(operation),
      remember: this.remember,
    };
  }
  private async send(operation: QualificationOperation) {
    return saveQualificationProgress(
      this.options.client,
      this.options.isCurrent,
      this.currentGeneration(),
      operation,
      operation.expectedUnitRevision ??
        this.revisions.get(key(operation.courseId, operation.unitId)) ??
        0,
    );
  }
  private flush = async (c: string, u: string) => {
    await flushOperations(this.context(), { courseId: c, unitId: u });
  };
  async initialize() {
    this.generation = await initializeQualificationGeneration(
      this.options.client,
      this.options.isCurrent,
    );
    return this.generation;
  }
  load = async (courseId: string, unitId: string) => {
    const record = await loadQualificationProgressForUnit(
      this.outbox,
      this.options.client,
      this.options.isCurrent,
      this.currentGeneration(),
      courseId,
      unitId,
      this.flush,
    );
    return this.remember(record);
  };
  save = async (
    courseId: string,
    unitId: string,
    snapshot: QualificationProgress,
    _expectedRevision: number,
  ) => saveQualificationSnapshot(this.context(), courseId, unitId, snapshot);
  savePosition = async (courseId: string, unitId: string, reachedId: string) =>
    saveQualificationPosition(
      this.context(),
      courseId,
      unitId,
      reachedId,
      this.revisions.get(key(courseId, unitId)) ?? 0,
    );
  saveAnswer = async (...args: [string, string, string, string[], boolean, string, number]) =>
    saveQualificationAnswer(this.context(), ...args, this.revisions.get(key(args[0], args[1])) ?? 0);
  pending = () => pendingQualificationProgress(this.outbox, this.generation);
  retryPending = (courseId: string, unitId: string, target: QualificationDiscardTarget) =>
    retryPendingQualificationProgress(
      this.outbox,
      this.options.client,
      this.options.isCurrent,
      () => this.currentGeneration(),
      () => this.context(),
      this.remember,
      courseId,
      unitId,
      target,
    );
  discardAndLoad = (...args: [string, string, QualificationDiscardTarget]) =>
    discardAndLoadMemberProgress(
      this.outbox,
      this.options.client,
      this.options.isCurrent,
      () => this.currentGeneration(),
      this.remember,
      ...args,
    );
}
