import {
  MemberQualificationOperationOutbox,
  type QualificationDiscardTarget,
  type QualificationOperation,
} from './memberOutbox';
import { discardAndLoadMemberProgress } from './memberProgressDiscard';
import {
  initializeQualificationGeneration,
  loadQualificationProgressForUnit,
  pendingQualificationProgress,
} from './memberProgressRecovery';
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
  saveQualificationOperation,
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
      this.revisions.get(key(operation.courseId, operation.unitId)) ?? 0,
    );
  }
  private flush = (c: string, u: string) => flushOperations(this.context(), { courseId: c, unitId: u });
  async initialize() {
    this.generation = await initializeQualificationGeneration(
      this.options.client,
      this.options.isCurrent,
    );
    return this.generation;
  }
  async load(courseId: string, unitId: string): Promise<QualificationProgressRecord> {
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
  }
  async save(
    courseId: string,
    unitId: string,
    snapshot: QualificationProgress,
    _expectedRevision: number,
  ) {
    return saveQualificationSnapshot(this.context(), courseId, unitId, snapshot);
  }
  async savePosition(courseId: string, unitId: string, reachedId: string) {
    return saveQualificationOperation(this.context(), {
      operation: 'position',
      requestId: crypto.randomUUID(),
      courseId,
      unitId,
      reachedId,
    });
  }
  async saveAnswer(
    courseId: string,
    unitId: string,
    questionId: string,
    selected: string[],
    submitted: boolean,
    signature: string,
    expectedAnswerRevision: number,
  ) {
    return saveQualificationOperation(this.context(), {
      operation: 'answer',
      requestId: crypto.randomUUID(),
      courseId,
      unitId,
      questionId,
      selectedChoices: [...selected],
      submitted,
      questionSignature: signature,
      expectedRevision: expectedAnswerRevision,
    });
  }
  pending() {
    return this.generation === undefined
      ? Promise.resolve([])
      : pendingQualificationProgress(this.outbox, this.generation);
  }
  async discardAndLoad(courseId: string, unitId: string, target: QualificationDiscardTarget) {
    return discardAndLoadMemberProgress(
      this.outbox,
      this.options.client,
      this.options.isCurrent,
      () => this.currentGeneration(),
      this.remember,
      courseId,
      unitId,
      target,
    );
  }
}
