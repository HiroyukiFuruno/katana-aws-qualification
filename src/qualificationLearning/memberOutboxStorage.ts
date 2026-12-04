import {
  isQualificationSnapshot,
  type PendingQualificationWrite,
  QualificationOutboxGenerationAheadError,
  qualificationProgressOutboxKey,
  type StorageLike,
} from './memberOutboxTypes';

type StoredOutbox = { version: 1; generation: number; writes: PendingQualificationWrite[] };

export class MemberQualificationOutbox {
  readonly indexKey: string;

  constructor(
    private readonly storage: StorageLike,
    private readonly userId: string,
  ) {
    this.indexKey = qualificationProgressOutboxKey(userId);
  }

  read(key: string, generation: number) {
    const raw = this.storage.getItem(key);
    if (raw === null) return [];
    let value: StoredOutbox;
    try {
      value = JSON.parse(raw) as StoredOutbox;
    } catch {
      throw new Error('Invalid qualification progress outbox.');
    }
    if (
      value?.version !== 1 ||
      !Number.isSafeInteger(value.generation) ||
      !Array.isArray(value.writes) ||
      value.writes.some(
        (write) =>
          !write ||
          typeof write.requestId !== 'string' ||
          typeof write.courseId !== 'string' ||
          typeof write.unitId !== 'string' ||
          !Number.isSafeInteger(write.expectedRevision) ||
          write.expectedRevision < 0 ||
          !isQualificationSnapshot(write.snapshot),
      )
    )
      throw new Error('Invalid qualification progress outbox.');
    if (value.generation < generation) {
      this.storage.removeItem(key);
      return [];
    }
    if (value.generation > generation) throw new QualificationOutboxGenerationAheadError();
    return value.writes;
  }

  write(key: string, generation: number, writes: PendingQualificationWrite[]) {
    if (!writes.length) {
      this.storage.removeItem(key);
      return;
    }
    const raw = JSON.stringify({ version: 1, generation, writes } satisfies StoredOutbox);
    this.storage.setItem(key, raw);
    if (this.storage.getItem(key) !== raw) throw new Error('Qualification progress outbox save failed.');
  }

  keys() {
    const raw = this.storage.getItem(this.indexKey);
    if (raw === null) return [];
    try {
      const parsed = JSON.parse(raw) as unknown;
      if (!Array.isArray(parsed) || !parsed.every((key) => typeof key === 'string')) throw new Error();
      const prefix = `${this.indexKey}.`;
      const unique = new Set<string>();
      for (const key of parsed as string[]) {
        const parts = key.slice(prefix.length).split('.');
        if (
          unique.has(key) ||
          !key.startsWith(prefix) ||
          parts.length !== 2 ||
          !parts.every((part) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(part)) ||
          key !== qualificationProgressOutboxKey(this.userId, parts[0], parts[1])
        )
          throw new Error();
        unique.add(key);
      }
      return [...unique];
    } catch {
      throw new Error('Invalid qualification progress outbox index.');
    }
  }

  register(key: string) {
    const keys = this.keys();
    if (keys.includes(key)) return;
    const raw = JSON.stringify([...keys, key]);
    this.storage.setItem(this.indexKey, raw);
    if (this.storage.getItem(this.indexKey) !== raw)
      throw new Error('Qualification progress outbox index save failed.');
  }

  all(generation: number) {
    return this.keys().flatMap((key) => this.read(key, generation));
  }

  discard(generation: number, courseId: string, unitId: string) {
    for (const key of this.keys())
      this.write(
        key,
        generation,
        this.read(key, generation).filter(
          (item) => item.courseId !== courseId || item.unitId !== unitId,
        ),
      );
  }

  unit(generation: number, courseId: string, unitId: string) {
    return this.keys().flatMap((key) =>
      this.read(key, generation).filter((item) => item.courseId === courseId && item.unitId === unitId),
    );
  }
}
