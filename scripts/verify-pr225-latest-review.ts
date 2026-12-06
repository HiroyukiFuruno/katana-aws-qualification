import { requestAsRole } from '../test/data/rest-client.ts';
import {
  startCandidateDatabase,
  stopCandidateDatabase,
} from './current-candidate-integration-shared.ts';
import { psql, psqlAsDatabaseOwner } from './current-candidate-test-shared.ts';

const userId = '51515151-5151-4515-8515-515151515151';
const generation = 0;
const auditUnit = 'fundamentals.pr225-audit-candidate-only';
const requiredUnit = 'fundamentals.pr225-required-final-start';
const replayUnit = 'fundamentals.pr225-final-replay';
const version = 'review-v1';
const requiredSessionId = '52525252-5252-4525-8525-525252525252';
const replaySessionId = '53535353-5353-4535-8535-535353535353';

function sqlLiteral(value: unknown) {
  return `'${String(value).replaceAll("'", "''")}'`;
}

function finalQuestions(prefix: string) {
  return Array.from({ length: 12 }, (_, index) => ({
    position: index,
    questionId: `${prefix}-final-${index + 1}`,
    revision: 1,
    sourceVersion: version,
    category: 'review',
    selectionPolarity: 'correct',
    requiredChoices: 1,
    choiceIds: ['a', 'b'],
    correctChoiceIds: ['a'],
  }));
}

function catalogSql(unitId: string, plan: unknown[], questions: unknown[]) {
  return `insert into public.published_fundamentals_catalogs(unit_id, content_version, content_hash, plan, final_questions)
    values (${sqlLiteral(unitId)}, ${sqlLiteral(version)}, extensions.digest(${sqlLiteral(unitId)}, 'sha256'),
      ${sqlLiteral(JSON.stringify(plan))}::jsonb, ${sqlLiteral(JSON.stringify(questions))}::jsonb);`;
}

async function rpc<T>(name: string, body: Record<string, unknown>) {
  const response = await requestAsRole(`/rpc/${name}`, 'authenticated', userId, {
    method: 'POST',
    body,
  });
  const text = await response.text();
  if (!response.ok) throw new Error(`${name} failed: ${response.status} ${text}`);
  return JSON.parse(text) as T;
}

const requiredPlan = [
  { position: 1, kind: 'slide', id: 'required-slide', required: true },
  {
    position: 2,
    kind: 'checkpoint',
    id: 'required-checkpoint-step',
    required: true,
    question: {
      questionId: 'required-checkpoint-question',
      revision: 1,
      sourceVersion: version,
      category: 'review',
      selectionPolarity: 'correct',
      requiredChoices: 1,
      explanationRef: 'checkpoint:required-checkpoint-question',
      choiceIds: ['a', 'b'],
      correctChoiceIds: ['a'],
    },
  },
];

const replayPlan = [{ position: 1, kind: 'slide', id: 'replay-slide', required: true }];

try {
  await startCandidateDatabase([
    '202612050006_fundamentals_progress_current_candidate.sql',
    '202612050007_fundamentals_progress_cutover_guard.sql',
  ]);
  psql(`
    insert into auth.users(id, email) values (${sqlLiteral(userId)}, 'pr225-latest-review@example.test');
    insert into public.learning_state(user_id) values (${sqlLiteral(userId)});
    ${catalogSql(auditUnit, [{ position: 1, kind: 'slide', id: 'audit-slide', required: true }], finalQuestions('audit'))}
    ${catalogSql(requiredUnit, requiredPlan, finalQuestions('required'))}
    ${catalogSql(replayUnit, replayPlan, finalQuestions('replay'))}
  `);

  await rpc('ensure_fundamentals_progress_current_candidate_for_current_user', {
    p_unit_id: auditUnit,
    p_content_version: version,
    p_generation: generation,
  });
  await rpc('ensure_fundamentals_progress_current_candidate_for_current_user', {
    p_unit_id: requiredUnit,
    p_content_version: version,
    p_generation: generation,
  });
  await rpc('ensure_fundamentals_progress_current_candidate_for_current_user', {
    p_unit_id: replayUnit,
    p_content_version: version,
    p_generation: generation,
  });

  psqlAsDatabaseOwner(`
    set role service_role;
    select set_config('request.jwt.claim.role', 'service_role', false);
    do $$ declare result jsonb; begin
      select public.audit_fundamentals_progress_current_candidate(${generation}) into result;
      if result->>'mismatchRows' <> '0' then
        raise exception 'blank candidate-only seed was not accepted: %', result;
      end if;
    end $$;
    reset role;
  `);

  psqlAsDatabaseOwner(`
    update public.fundamentals_progress_current_candidate
       set snapshot = jsonb_set(snapshot, '{reached}', '["unexpected"]'::jsonb, true)
     where user_id = ${sqlLiteral(userId)} and unit_id = ${sqlLiteral(auditUnit)};
    set role service_role;
    select set_config('request.jwt.claim.role', 'service_role', false);
    do $$ declare result jsonb; begin
      select public.audit_fundamentals_progress_current_candidate(${generation}) into result;
      if (result->>'mismatchRows')::integer = 0 then
        raise exception 'audit missed unexpected candidate-only progress: %', result;
      end if;
    end $$;
    reset role;
  `);

  psqlAsDatabaseOwner(`
    update public.fundamentals_progress_current_candidate
       set snapshot = jsonb_set(
         jsonb_set(
           jsonb_set(snapshot, '{reached}', '["replay-slide"]'::jsonb, true),
           '{legacy,sourceSnapshot,byVersion,${version},completedSlideIds}',
           '["replay-slide"]'::jsonb, true
         ),
         '{legacy,sourceSnapshot,byVersion,${version},furthestPlanPosition}',
         '1'::jsonb, true
       )
     where user_id = ${sqlLiteral(userId)} and unit_id = ${sqlLiteral(replayUnit)};
    drop table public.fundamentals_unit_progress;
  `);

  const rejected = await requestAsRole(
    '/rpc/start_fundamentals_final_current_candidate',
    'authenticated',
    userId,
    {
      method: 'POST',
      body: {
        p_session_id: requiredSessionId,
        p_unit_id: requiredUnit,
        p_content_version: version,
        p_expected_progress_revision: 0,
        p_expected_generation: generation,
      },
    },
  );
  if (rejected.ok || !(await rejected.text()).includes('required steps are incomplete')) {
    throw new Error('final start accepted an incomplete required plan');
  }

  const firstStart = await rpc<Record<string, unknown>>('start_fundamentals_final_current_candidate', {
    p_session_id: replaySessionId,
    p_unit_id: replayUnit,
    p_content_version: version,
    p_expected_progress_revision: 0,
    p_expected_generation: generation,
  });
  const replayed = await rpc<Record<string, unknown>>('start_fundamentals_final_current_candidate', {
    p_session_id: replaySessionId,
    p_unit_id: replayUnit,
    p_content_version: version,
    p_expected_progress_revision: 0,
    p_expected_generation: generation,
  });
  if (firstStart.revision !== replayed.revision) throw new Error('final start replay advanced revision');
  const replaySnapshot = replayed.snapshot as Record<string, unknown>;
  const replayLegacy = replaySnapshot.legacy as Record<string, unknown>;
  const finalSessions = replayLegacy.finalSessions as Record<string, unknown>;
  if (!finalSessions || Object.keys(finalSessions).filter((id) => id === replaySessionId).length !== 1)
    throw new Error('final start replay duplicated the session');

  console.log('PR225 latest review regression passed');
} finally {
  stopCandidateDatabase();
}
