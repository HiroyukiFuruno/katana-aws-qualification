import { psql, rpc } from './current-candidate-test-shared';
import {
  asset,
  client as fixtureClient,
  currentVersion,
  draftSessionId,
  finalQuestions,
  otherUserId,
  secondDraftSessionId,
  sql,
  userId,
} from './verify-pr225-historical-legacy-load-fixture';

type DraftResolution = {
  status: string;
  candidates: Array<{
    progressState?: string;
    progressRevision?: number | null;
    sessionId?: string;
  }>;
};

const client = fixtureClient;
const resolveDraft = (name: string, subject = userId) =>
  rpc<DraftResolution>(name, { p_unit_id: asset.unit.id, p_expected_generation: 0 }, subject);

async function assertResolution(status: string, states: string[], label: string) {
  for (const name of [
    'resolve_fundamentals_final_draft_current_candidate',
    'resolve_fundamentals_final_draft',
  ]) {
    const result = await resolveDraft(name);
    if (result.status !== status)
      throw new Error(`${label}: ${name} returned ${result.status}: ${JSON.stringify(result)}.`);
    const actualStates = result.candidates.map((candidate) => candidate.progressState ?? 'missing');
    if (JSON.stringify(actualStates) !== JSON.stringify(states))
      throw new Error(`${label}: ${name} returned states ${JSON.stringify(actualStates)}.`);
    if (
      states.includes('active') &&
      !result.candidates.some((candidate) => candidate.progressRevision !== null)
    )
      throw new Error(`${label}: ${name} omitted the active progress revision.`);
  }
}

export async function runDraftResolutionRegression() {
  psql(`update public.fundamentals_progress_current_candidate
    set snapshot = jsonb_set(snapshot, '{legacy,sourceSnapshot,byVersion}',
      ${sql(JSON.stringify({ [currentVersion]: { activeFinalSessionId: null } }))}::jsonb, true)
    where user_id = ${sql(userId)} and unit_id = ${sql(asset.unit.id)};`);
  await assertResolution('inconsistent', ['missing'], 'different content version only');

  psql(`update public.fundamentals_progress_current_candidate
    set snapshot = jsonb_set(snapshot, '{legacy,sourceSnapshot,byVersion}',
      coalesce(snapshot->'legacy'->'sourceSnapshot'->'byVersion', '{}'::jsonb)
        || jsonb_build_object(${sql(asset.contentVersion)}, jsonb_build_object('activeFinalSessionId', ${sql(draftSessionId)}::text)), true)
    where user_id = ${sql(userId)} and unit_id = ${sql(asset.unit.id)};`);
  await assertResolution('ready', ['active'], 'matching content version and active session');

  for (const activeSessionId of [secondDraftSessionId, draftSessionId]) {
    psql(`update public.fundamentals_progress_current_candidate
      set snapshot = jsonb_set(snapshot,
        '{legacy,sourceSnapshot,byVersion,${asset.contentVersion},activeFinalSessionId}',
        to_jsonb(${sql(activeSessionId)}::text), true)
      where user_id = ${sql(userId)} and unit_id = ${sql(asset.unit.id)};`);
    if (activeSessionId === secondDraftSessionId)
      await assertResolution('inconsistent', ['missing'], 'different active session');
  }

  psql(`delete from public.fundamentals_progress_current_candidate
    where user_id = ${sql(userId)} and unit_id = ${sql(asset.unit.id)};`);
  await assertResolution('inconsistent', ['missing'], 'candidate absent');
  await client.rpc('ensure_fundamentals_progress_current_candidate_for_current_user', {
    p_unit_id: asset.unit.id,
    p_content_version: asset.contentVersion,
    p_generation: 0,
  });
  await assertResolution('ready', ['active'], 'candidate restored');

  psql(`insert into public.fundamentals_final_sessions(
      user_id, session_id, unit_id, content_version, catalog_hash, start_hash,
      question_order, responses, position, state, score, required_score, passed,
      started_at, revision
    ) values (
      ${sql(userId)}, ${sql(secondDraftSessionId)}, ${sql(asset.unit.id)}, ${sql(currentVersion)},
      extensions.digest('pr225-historical-second-draft', 'sha256'),
      extensions.digest('pr225-historical-second-start', 'sha256'),
      ${sql(JSON.stringify(finalQuestions))}::jsonb, '{}'::jsonb, 0, 'draft', null,
      ${asset.finalPolicy.passCorrect}, null, '2026-01-02T00:01:00.000000Z', 1
    );`);
  await assertResolution('inconsistent', ['active', 'missing'], 'multiple drafts');
  psql(
    `delete from public.fundamentals_final_sessions where session_id = ${sql(secondDraftSessionId)};`,
  );
  for (const name of [
    'resolve_fundamentals_final_draft_current_candidate',
    'resolve_fundamentals_final_draft',
  ]) {
    const otherUserResult = await resolveDraft(name, otherUserId);
    if (otherUserResult.status !== 'none' || otherUserResult.candidates.length !== 0)
      throw new Error(`Other-user draft data crossed the authorization boundary in ${name}.`);
  }
}
