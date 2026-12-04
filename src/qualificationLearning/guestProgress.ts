import { withHistoryLock } from '../historyLock';
import { qualificationProgressPrefix } from '../learningStorage';
import { type BrowserStorage, canPersistGuestProgress } from '../progress/guest';
import { registerGuestLearningMemory } from '../progress/guestMemoryLifecycle';

export { qualificationProgressPrefix } from '../learningStorage';

export type GuestQualificationRecord = { revision: number; progress: unknown };

export class QualificationProgressConflict extends Error {
  constructor() {
    super('Qualification progress changed in another session.');
  }
}

function readRecord(raw: string | null): GuestQualificationRecord | undefined {
  if (raw === null) return undefined;
  const value: unknown = JSON.parse(raw);
  if (!value || typeof value !== 'object' || Array.isArray(value))
    throw new Error('Invalid qualification progress.');
  const record = value as Record<string, unknown>;
  if (
    !Number.isSafeInteger(record.revision) ||
    (record.revision as number) < 1 ||
    !('progress' in record)
  )
    throw new Error('Invalid qualification progress.');
  return { revision: record.revision as number, progress: record.progress };
}

export class GuestQualificationProgress {
  private readonly memory = new Map<string, { record: GuestQualificationRecord; base: string | null }>();
  private epoch = 0;
  private disposed = false;
  private readonly unregister: () => void;

  constructor(
    private readonly storage: BrowserStorage,
    private readonly isCurrent: () => boolean,
  ) {
    this.unregister = registerGuestLearningMemory(() => {
      this.epoch++;
      this.memory.clear();
    });
  }

  dispose() {
    this.disposed = true;
    this.epoch++;
    this.unregister();
    this.memory.clear();
  }

  private current() {
    if (this.disposed || !this.isCurrent()) throw new Error('Progress owner changed.');
  }

  private key(courseId: string, unitId: string) {
    if (![courseId, unitId].every((id) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)))
      throw new Error('Invalid qualification progress identity.');
    return `${qualificationProgressPrefix}${courseId}.${unitId}`;
  }

  async load(courseId: string, unitId: string): Promise<GuestQualificationRecord | undefined> {
    return withHistoryLock(() => {
      this.current();
      const key = this.key(courseId, unitId);
      const pending = this.memory.get(key);
      if (!canPersistGuestProgress(this.storage)) return structuredClone(pending?.record);
      const raw = this.storage.getItem(key);
      if (pending && raw !== pending.base) throw new QualificationProgressConflict();
      return structuredClone(pending?.record ?? readRecord(raw));
    });
  }

  async discardAndLoad(courseId: string, unitId: string): Promise<GuestQualificationRecord | undefined> {
    return withHistoryLock(() => {
      this.current();
      const key = this.key(courseId, unitId);
      const record = canPersistGuestProgress(this.storage)
        ? readRecord(this.storage.getItem(key))
        : undefined;
      this.memory.delete(key);
      return structuredClone(record);
    });
  }

  async save(courseId: string, unitId: string, revision: number, progress: unknown) {
    const epoch = this.epoch;
    return withHistoryLock(() => {
      this.current();
      if (epoch !== this.epoch) throw new Error('Qualification progress was reset.');
      if (!Number.isSafeInteger(revision) || revision < 0)
        throw new Error('Invalid qualification progress revision.');
      const key = this.key(courseId, unitId);
      const pending = this.memory.get(key);
      const persistent = canPersistGuestProgress(this.storage);
      const raw = persistent ? this.storage.getItem(key) : null;
      if (persistent && pending && raw !== pending.base) throw new QualificationProgressConflict();
      const current = pending?.record ?? readRecord(raw);
      if ((current?.revision ?? 0) !== revision) throw new QualificationProgressConflict();
      const next = { revision: revision + 1, progress: structuredClone(progress) };
      if (persistent) {
        const serialized = JSON.stringify(next);
        this.storage.setItem(key, serialized);
        if (this.storage.getItem(key) !== serialized)
          throw new Error('Qualification progress save failed.');
        this.memory.delete(key);
      } else {
        this.memory.set(key, { record: next, base: pending?.base ?? null });
      }
      return structuredClone(next);
    });
  }
}
