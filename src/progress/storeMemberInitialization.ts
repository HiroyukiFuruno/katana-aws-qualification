import type { MemberProgressRepository } from './member';
import { OutboxGenerationAheadError } from './retryOutboxStorage';
import type { ProgressStoreInput, ProgressReadyData } from './storeTypes';

export async function initializeMemberGeneration(
  member: MemberProgressRepository,
  setGeneration: (generation: number) => Promise<void>,
) {
  try {
    await setGeneration(await member.initialize());
  } catch (error) {
    if (!(error instanceof OutboxGenerationAheadError)) throw error;
    await setGeneration(await member.initialize());
  }
}

function loadMemberHistory(
  member: MemberProgressRepository,
  input: Pick<ProgressStoreInput, 'historyCertificationId' | 'historyQuestionIds' | 'loadHistory'>,
) {
  if (input.loadHistory === false) return Promise.resolve([]);
  if (!input.historyQuestionIds) return member.loadAttempts();
  if (!input.historyCertificationId) throw new Error('History certification is required.');
  return member.loadAttemptsForQuestions(input.historyQuestionIds, input.historyCertificationId);
}

export async function loadMemberProgress(
  member: MemberProgressRepository,
  setGeneration: (generation: number) => Promise<void>,
  input: Pick<ProgressStoreInput, 'historyCertificationId' | 'historyQuestionIds' | 'loadHistory'>,
): Promise<ProgressReadyData> {
  await initializeMemberGeneration(member, setGeneration);
  const history = loadMemberHistory(member, input);
  const [events, profile] = await Promise.all([history, member.loadProfile()]);
  return {
    attempts: events,
    corruptRows: 0,
    profile: profile.profile,
    profileRevision: profile.revision,
  };
}
