import type { Attempt } from '../attempts';
import { eventFromRow, eventPayload, type MemberEvent } from './memberEventCodec';
import type { Profile } from './profileTypes';
import type { MemberProgressOwner, ProgressOperation, ProgressRpcClient } from './types';
import { assertCurrentProgressOwner } from './types';

export type { MemberEvent } from './memberEventCodec';

type ProfileSnapshotRow = {
  earned: string[];
  answers: Record<string, number>;
  presentation?: unknown;
  revision: number;
};

function profilePresentation(value: unknown): Pick<Profile, 'optionOrders' | 'order'> {
  if (!value || typeof value !== 'object' || Array.isArray(value))
    return { optionOrders: {}, order: [] };
  const presentation = value as { optionOrders?: unknown; order?: unknown };
  const order = Array.isArray(presentation.order)
    ? presentation.order.filter((item): item is string => typeof item === 'string')
    : [];
  const optionOrders =
    presentation.optionOrders &&
    typeof presentation.optionOrders === 'object' &&
    !Array.isArray(presentation.optionOrders)
      ? Object.fromEntries(
          Object.entries(presentation.optionOrders).flatMap(([key, candidate]) =>
            Array.isArray(candidate) && candidate.every((item) => Number.isSafeInteger(item))
              ? [[key, candidate]]
              : [],
          ),
        )
      : {};
  return { optionOrders, order };
}

export type MemberProgressRepository = {
  readonly owner: MemberProgressOwner;
  append(event: MemberEvent): Promise<string>;
  assertCurrent(): void;
  initialize(): Promise<number>;
  refreshGeneration(): Promise<boolean>;
  loadAttempts(question?: Pick<Attempt, 'questionId' | 'questionRevision'>): Promise<MemberEvent[]>;
  loadProfile(): Promise<{ profile: Profile; revision: number }>;
  replaceProfile(profile: Profile, expectedRevision: number): Promise<number>;
  reset(): Promise<number>;
  write<T>(name: string, args: Record<string, unknown>): Promise<T>;
};

export function createMemberProgressRepository(
  owner: MemberProgressOwner,
  client: ProgressRpcClient,
  operation: ProgressOperation,
): MemberProgressRepository {
  let generation: number | undefined;
  async function rpc<T>(name: string, args: Record<string, unknown>) {
    assertCurrentProgressOwner(operation);
    const result = await client.rpc<T>(name, args);
    assertCurrentProgressOwner(operation);
    return result;
  }
  async function selectAttempts(filters?: Record<string, string>) {
    assertCurrentProgressOwner(operation);
    const result = await client.select<Parameters<typeof eventFromRow>[0][]>(
      'learning_events',
      filters,
      'attempts',
    );
    assertCurrentProgressOwner(operation);
    return result;
  }
  async function write<T>(name: string, args: Record<string, unknown>) {
    return rpc<T>(name, { ...args, p_expected_generation: generation });
  }
  return {
    owner,
    assertCurrent: () => assertCurrentProgressOwner(operation),
    async initialize() {
      generation = await rpc<number>('initialize_learning_state', {});
      return generation;
    },
    async refreshGeneration() {
      const previous = generation;
      generation = await rpc<number>('initialize_learning_state', {});
      return previous !== generation;
    },
    append: (event) =>
      write<string>('append_learning_event', {
        p_event: eventPayload(event),
      }),
    async loadAttempts(question) {
      const initialGeneration = generation;
      const rows = await selectAttempts(
        question && {
          question_id: `eq.${question.questionId}`,
          question_revision: `eq.${question.questionRevision}`,
        },
      );
      if (initialGeneration !== undefined) {
        const currentGeneration = await rpc<number>('initialize_learning_state', {});
        if (currentGeneration !== initialGeneration)
          throw new Error('Learning data changed during read');
      }
      return rows.map(eventFromRow);
    },
    async loadProfile() {
      const [snapshot] = await rpc<ProfileSnapshotRow[]>('load_roadmap_profile_snapshot_v2', {});
      return {
        profile: {
          earned: snapshot?.earned ?? [],
          answers: snapshot?.answers ?? {},
          ...profilePresentation(snapshot?.presentation),
        },
        revision: snapshot?.revision ?? 0,
      };
    },
    replaceProfile: (profile, expectedRevision) =>
      write<number>('replace_roadmap_profile_v2', {
        p_earned: profile.earned,
        p_answers: profile.answers,
        p_presentation: { optionOrders: profile.optionOrders, order: profile.order },
        p_expected_revision: expectedRevision,
      }),
    async reset() {
      generation = await write<number>('reset_my_learning_data', {});
      return generation;
    },
    write,
  };
}
