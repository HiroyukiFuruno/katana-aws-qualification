import type { ProgressRpcClient } from '../src/progress';

export type MemoryStorage = Storage & { values: Map<string, string> };

export function memoryStorage(): MemoryStorage {
  const values = new Map<string, string>();
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => void values.set(key, value),
    removeItem: (key) => void values.delete(key),
    clear() {},
    key: () => null,
    length: 0,
    values,
  } as MemoryStorage;
}

export function qualificationRecord(
  courseId: unknown,
  unitId: unknown,
  reached: string[] = [],
  revision = 0,
  answers: Record<string, unknown> = {},
) {
  return { courseId, unitId, progress: { reached, answers }, revision };
}

export function qualificationClient(
  handler: (name: string, args: Record<string, unknown>) => unknown | Promise<unknown>,
  generation = 1,
): ProgressRpcClient {
  return {
    async rpc(name, args) {
      if (name === 'initialize_learning_state') return generation;
      return handler(name, args);
    },
    async select() {
      return [];
    },
  };
}
