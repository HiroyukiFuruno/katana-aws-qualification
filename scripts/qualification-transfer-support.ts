import { qualificationProgressPrefix } from '../src/learningStorage';
import { type BrowserStorage, guestProgressConsentKey } from '../src/progress/guest';
import type { ProgressRpcClient } from '../src/progress/types';
import { studyCheckpointSignature } from '../src/qualificationLearning/progressCodec';
import { createParagraphManifest } from '../src/qualificationLearning/qualificationManifest';
import { importGuestQualificationProgress } from '../src/qualificationLearning/qualificationTransfer';
import type { StudyUnit } from '../src/qualificationLearning/types';

export const question = {
  id: 'q1',
  prompt: 'P',
  choices: [{ id: 'a', text: 'A', explanation: 'E' }],
  correct: ['a'],
};
export const unit: StudyUnit = {
  id: 'u1',
  title: 'U',
  objective: 'O',
  prerequisites: [],
  sections: [{ id: 'intro', title: 'I', paragraphs: ['p'], sources: [] }],
  checkpoints: [question],
  glossaryTerms: [],
};
export const snapshot = {
  stepId: 'check/q1',
  responses: { q1: { selected: ['a'], submitted: true, signature: studyCheckpointSignature(question) } },
};
export const importedProgress = { reached: ['checkpoint:q1'], answers: snapshot.responses };
export function storage(values = new Map<string, string>()): BrowserStorage {
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => void values.set(key, value),
    removeItem: (key) => void values.delete(key),
  };
}
export function setup(
  response: unknown = {
    courseId: 'c1',
    unitId: 'u1',
    progress: {
      reached: importedProgress.reached,
      answers: { q1: { ...snapshot.responses.q1, revision: 1 } },
    },
    revision: 1,
  },
  state = { current: true, generation: 4 },
) {
  const calls: Array<{ name: string; args: Record<string, unknown> }> = [];
  const client: ProgressRpcClient = {
    async rpc<T>(name, args) {
      calls.push({ name, args });
      if (name === 'initialize_learning_state') return state.generation as T;
      if (response instanceof Error) throw response;
      return response as T;
    },
    async select<T>() {
      return [] as T;
    },
  };
  return { client, calls, state };
}
export function input(
  values: Map<string, string>,
  client: ProgressRpcClient,
  state: { current: boolean; generation: number },
  canonical = unit,
) {
  return {
    owner: { kind: 'member' as const, userId: 'user-1', generation: state.generation },
    client,
    storage: storage(values),
    canonical,
    manifest: createParagraphManifest(canonical),
    isCurrent: () => state.current,
  };
}
export function seed(values: Map<string, string>, progress: unknown = snapshot) {
  values.set(guestProgressConsentKey, 'granted');
  values.set(`${qualificationProgressPrefix}c1.u1`, JSON.stringify({ revision: 1, progress }));
}
export function seeded(progress: unknown = snapshot) {
  const values = new Map<string, string>();
  seed(values, progress);
  return values;
}
export function transfer(
  values: Map<string, string>,
  setupValue: ReturnType<typeof setup>,
  canonical = unit,
) {
  return importGuestQualificationProgress(
    input(values, setupValue.client, setupValue.state, canonical),
    'c1',
    'u1',
  );
}
export { qualificationProgressPrefix };
