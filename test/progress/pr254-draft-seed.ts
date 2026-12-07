import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseDeliveryIndex } from '../../src/fundamentals/delivery/loadIndex';
import { parseDeliveryUnit } from '../../src/fundamentals/delivery/loadUnit';

const deliveryRoot = resolve(import.meta.dir, '../../public/fundamentals/delivery');
const deliveryIndex = parseDeliveryIndex(
  JSON.parse(readFileSync(resolve(deliveryRoot, 'index.json'), 'utf8')),
);
const cloudConceptsEntry = deliveryIndex.units.find(
  (entry) => entry.unitId === 'fundamentals.cloud-concepts',
);
if (!cloudConceptsEntry) throw new Error('Missing cloud-concepts delivery fixture.');
const cloudConceptsAsset = parseDeliveryUnit(
  JSON.parse(readFileSync(resolve(deliveryRoot, `${cloudConceptsEntry.slug}.json`), 'utf8')),
  cloudConceptsEntry,
);
// 互換性を検証するため、現行と同じ採点規則を持つ検証専用の旧版を用いる。
const historicalVersion = createHash('sha256')
  .update(`pr254-browser-compatible:${cloudConceptsAsset.contentVersion}`)
  .digest('hex');

function sql(value: unknown) {
  return `'${String(value).replaceAll("'", "''")}'`;
}

function catalogPlan() {
  return cloudConceptsAsset.steps
    .filter((step) => step.kind !== 'final')
    .map((step, position) => {
      if (step.kind !== 'checkpoint') return { position, kind: 'slide', id: step.id, required: true };
      const question = cloudConceptsAsset.checkpoints.find((item) => item.id === step.assessmentId);
      if (!question) throw new Error(`Missing checkpoint fixture: ${step.id}`);
      return {
        position,
        kind: 'checkpoint',
        id: step.id,
        required: true,
        question: {
          questionId: question.id,
          revision: question.revision,
          sourceVersion: question.version,
          category: question.category,
          selectionPolarity: question.selectionPolarity,
          requiredChoices: question.requiredChoices,
          explanationRef: `checkpoint:${question.id}`,
          choiceIds: question.choices.map((choice) => choice.id),
          correctChoiceIds: question.correct,
        },
      };
    });
}

function catalogQuestions() {
  return cloudConceptsAsset.finalQuestions.map((question, position) => ({
    position,
    questionId: question.id,
    revision: question.revision,
    sourceVersion: question.version,
    category: question.category,
    selectionPolarity: question.selectionPolarity,
    requiredChoices: question.requiredChoices,
    choiceIds: question.choices.map((choice) => choice.id),
    correctChoiceIds: question.correct,
  }));
}

export function seedPr254Draft(userId: string) {
  if (!/^[0-9a-f-]{36}$/i.test(userId)) throw new Error('Invalid user id.');
  const sessionId = crypto.randomUUID();
  const plan = catalogPlan();
  const questions = catalogQuestions();
  const responses = Object.fromEntries(
    cloudConceptsAsset.finalQuestions.slice(0, -1).map((question, position) => [
      position,
      {
        questionRef: {
          questionId: question.id,
          revision: question.revision,
          sourceVersion: question.version,
        },
        selected: question.correct,
        selectedAt: '2026-01-02T00:00:00.000000Z',
        durationMs: 20,
      },
    ]),
  );
  const slideIds = plan.filter((step) => step.kind === 'slide').map((step) => step.id);
  const checkpointIds = plan.filter((step) => step.kind === 'checkpoint').map((step) => step.id);
  const oldProgress = {
    unitId: cloudConceptsAsset.unit.id,
    contentVersion: historicalVersion,
    completedSlideIds: slideIds,
    completedCheckpointIds: checkpointIds,
    furthestPlanPosition: plan.length,
    resumeStage: 'final',
    resumeStepId: null,
    activeFinalSessionId: sessionId,
    passedFinalSessionId: null,
    passedAt: null,
    revision: 7,
  };
  const setup = `
insert into public.learning_state(user_id) values (${sql(userId)}) on conflict (user_id) do nothing;
insert into public.published_fundamentals_catalogs(unit_id, content_version, content_hash, plan, final_questions, published_at)
select unit_id, ${sql(historicalVersion)}, decode(${sql(historicalVersion)}, 'hex'), plan, final_questions, '2020-01-01T00:00:00Z'
  from public.published_fundamentals_catalogs
 where unit_id = ${sql(cloudConceptsAsset.unit.id)}
   and content_version = ${sql(cloudConceptsAsset.contentVersion)}
on conflict (unit_id, content_version) do nothing;
insert into public.fundamentals_final_sessions(
  user_id, session_id, unit_id, content_version, catalog_hash, start_hash,
  question_order, responses, position, state, score, required_score, passed,
  started_at, revision
) values (
  ${sql(userId)}, ${sql(sessionId)}, ${sql(cloudConceptsAsset.unit.id)}, ${sql(historicalVersion)},
  decode(${sql(historicalVersion)}, 'hex'), extensions.digest('pr254-browser-start', 'sha256'),
  ${sql(JSON.stringify(questions))}::jsonb, ${sql(JSON.stringify(responses))}::jsonb, 11, 'draft', null,
  10, null, '2026-01-02T00:00:00.000000Z', 11
);
select set_config('request.jwt.claims', ${sql(JSON.stringify({ sub: userId, role: 'authenticated' }))}, false);
select public.initialize_learning_state();
select public.ensure_fundamentals_progress_current_candidate_base(
  ${sql(userId)}, ${sql(cloudConceptsAsset.unit.id)}, ${sql(cloudConceptsAsset.contentVersion)}, 0
);
update public.fundamentals_progress_current_candidate
   set snapshot = jsonb_set(
     snapshot,
     array['legacy', 'sourceSnapshot', 'byVersion', ${sql(historicalVersion)}],
     ${sql(JSON.stringify(oldProgress))}::jsonb,
     true
   )
 where user_id = ${sql(userId)} and unit_id = ${sql(cloudConceptsAsset.unit.id)};
do $$ begin
  if to_regclass('public.fundamentals_unit_progress_pr254_fixture') is not null then
    raise exception 'previous draft fixture was not cleaned up';
  end if;
  if to_regclass('public.fundamentals_unit_progress') is not null then
    alter table public.fundamentals_unit_progress rename to fundamentals_unit_progress_pr254_fixture;
  end if;
end $$;
select public.ensure_fundamentals_progress_current_candidate_for_current_user(
  ${sql(cloudConceptsAsset.unit.id)}, ${sql(cloudConceptsAsset.contentVersion)}, 0
);
do $$
declare
  v_content_version text;
  v_snapshot_version text;
  v_question_ref jsonb;
begin
  select content_version into v_content_version
    from public.fundamentals_final_sessions
   where user_id = ${sql(userId)} and session_id = ${sql(sessionId)};
  select snapshot #>> array['legacy', 'sourceSnapshot', 'byVersion', ${sql(cloudConceptsAsset.contentVersion)}, 'contentVersion']
    into v_snapshot_version
    from public.fundamentals_progress_current_candidate
   where user_id = ${sql(userId)} and unit_id = ${sql(cloudConceptsAsset.unit.id)};
  select question_order -> 11 into v_question_ref
    from public.fundamentals_final_sessions
   where user_id = ${sql(userId)} and session_id = ${sql(sessionId)};
  if v_content_version <> ${sql(cloudConceptsAsset.contentVersion)}
     or v_snapshot_version <> ${sql(cloudConceptsAsset.contentVersion)}
     or jsonb_build_object(
       'questionId', v_question_ref ->> 'questionId',
       'revision', (v_question_ref ->> 'revision')::integer,
       'sourceVersion', v_question_ref ->> 'sourceVersion'
     ) is distinct from ${sql(
       JSON.stringify({
         questionId: cloudConceptsAsset.finalQuestions[11]?.id,
         revision: cloudConceptsAsset.finalQuestions[11]?.revision,
         sourceVersion: cloudConceptsAsset.finalQuestions[11]?.version,
       }),
     )}::jsonb then
    raise exception 'P1 seed did not migrate current version: session %, snapshot %', v_content_version, v_snapshot_version;
  end if;
end $$;
begin;
select public.save_fundamentals_final_response_current_candidate(
  ${sql(sessionId)}, 12, 11,
  ${sql(
    JSON.stringify({
      questionId: cloudConceptsAsset.finalQuestions[11]?.id,
      revision: cloudConceptsAsset.finalQuestions[11]?.revision,
      sourceVersion: cloudConceptsAsset.finalQuestions[11]?.version,
    }),
  )}::jsonb,
  ${sql(JSON.stringify(cloudConceptsAsset.finalQuestions[11]?.correct ?? []))}::jsonb,
  0, '77777777-7777-4777-8777-777777777777', 20, 11
);
rollback;
`;
  const result = spawnSync(
    'docker',
    [
      'compose',
      '-f',
      'test/data/compose.yml',
      'exec',
      '-T',
      'database',
      'psql',
      '-v',
      'ON_ERROR_STOP=1',
      '-U',
      'supabase_auth_admin',
      '-d',
      'kaq_data',
      '-f',
      '-',
    ],
    { input: setup, encoding: 'utf8', env: process.env },
  );
  if (result.status !== 0) {
    throw new Error(result.stderr || 'P1 browser fixture setup failed');
  }
  return { sessionId, contentVersion: historicalVersion };
}

export { cloudConceptsAsset, historicalVersion };
