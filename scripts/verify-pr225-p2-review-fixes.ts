import { strict as assert } from 'node:assert';
import { lessonQuestionRef } from '../src/fundamentals/state/grade.ts';
import {
  asset,
  client,
  contentVersion,
  createSession,
  databaseQuery,
  importSource,
  initialGuestLesson,
  migration,
  psql,
  snapshot,
  startCandidateDatabase,
  stopCandidateDatabase,
  unitId,
} from './verify-guest-import-production-catalog-fixture.ts';

const failures: string[] = [];
const check = async (label: string, operation: () => Promise<void>) => {
  try {
    await operation();
  } catch (error) {
    failures.push(`${label}: ${String(error)}`);
  }
};

const oldVersion = 'old-cicd-version';
const oldSessionId = 'd5000000-0000-4000-8000-000000000001';

try {
  await startCandidateDatabase([migration, '202612060001_fundamentals_catalog_content_quality.sql']);
  const summaryMember = await createSession('p2-summary-before-backfill');
  await client(summaryMember.user.id).rpc('initialize_learning_state', {});
  const firstSlide = asset.steps.find((step) => step.kind === 'reading');
  if (!firstSlide) throw new Error('production catalog has no reading step');
  psql(`
    insert into public.fundamentals_unit_progress(
      user_id, unit_id, content_version, completed_slide_ids, furthest_plan_position,
      resume_stage, resume_step_id, revision
    ) values (
      '${summaryMember.user.id}', '${unitId}', '${contentVersion}',
      jsonb_build_array('${firstSlide.id}'), 1, 'slide', '${firstSlide.id}', 1
    );
    delete from public.fundamentals_progress_current_candidate
     where user_id = '${summaryMember.user.id}' and unit_id = '${unitId}';
  `);
  await check('summary keeps legacy progress before candidate backfill', async () => {
    const summary = await client(summaryMember.user.id).rpc<Array<Record<string, unknown>>>(
      'load_fundamentals_progress_current_candidate_summaries',
      { p_units: [{ unitId, contentVersion }], p_expected_generation: 0 },
    );
    assert.equal(summary[0]?.completedSlides, 1);
  });
  psql(
    'drop table public.fundamentals_unit_progress; select public.install_fundamentals_current_candidate_retired_rpc_wrappers();',
  );

  const cursorMember = await createSession('p2-final-cursor');
  await client(cursorMember.user.id).rpc('initialize_learning_state', {});
  const cursorSessionId = 'd6000000-0000-4000-8000-000000000002';
  psql(`
    insert into public.fundamentals_final_sessions(
      user_id, session_id, unit_id, content_version, catalog_hash, start_hash,
      question_order, position, required_score
    )
    select '${cursorMember.user.id}', '${cursorSessionId}', unit_id, content_version,
      content_hash, extensions.digest('${cursorSessionId}', 'sha256'), final_questions,
      5, ceil(jsonb_array_length(final_questions) * 0.8)::integer
      from public.published_fundamentals_catalogs
     where unit_id = '${unitId}' and content_version = '${contentVersion}';
  `);
  await check('final cursor persists when navigating backwards', async () => {
    const question = asset.finalQuestions[0];
    const result = await client(cursorMember.user.id).rpc(
      'save_fundamentals_final_response_current_candidate',
      {
        p_session_id: cursorSessionId,
        p_expected_revision: 0,
        p_position: 0,
        p_question_ref: lessonQuestionRef(question),
        p_selected: question.correct,
        p_expected_generation: 0,
        p_receipt_id: 'd6000000-0000-4000-8000-000000000003',
        p_duration_ms: 10,
        p_cursor_position: 2,
      },
    );
    assert.equal(result.snapshot.legacy.finalSessions[cursorSessionId].position, 2);
  });

  const versionMember = await createSession('p2-content-version-isolation');
  psql(`
    with base_catalog as (
      select unit_id, content_hash, plan, final_questions
        from public.published_fundamentals_catalogs
       where unit_id = '${unitId}' and content_version = '${contentVersion}'
    ), old_catalog as (
      insert into public.published_fundamentals_catalogs(unit_id, content_version, content_hash, plan, final_questions)
      select unit_id, '${oldVersion}', extensions.digest(content_hash || convert_to('${oldVersion}', 'utf8'), 'sha256'), plan,
        (select jsonb_agg(jsonb_set(jsonb_set(value, '{revision}', to_jsonb((value->>'revision')::integer - 1), true), '{sourceVersion}', to_jsonb('${oldVersion}'::text), true) order by (value->>'position')::integer)
           from jsonb_array_elements(final_questions) entry(value))
        from base_catalog returning *
    )
    insert into public.fundamentals_final_sessions(
      user_id, session_id, unit_id, content_version, catalog_hash, start_hash,
      question_order, responses, position, required_score, started_at
    )
    select '${versionMember.user.id}'::uuid, '${oldSessionId}'::uuid, unit_id, content_version,
      content_hash, extensions.digest('${oldSessionId}', 'sha256'), final_questions,
      (select jsonb_object_agg(value->>'position', jsonb_build_object(
        'questionRef', jsonb_build_object('questionId', value->>'questionId', 'revision', (value->>'revision')::integer, 'sourceVersion', value->>'sourceVersion'),
        'selected', '[]'::jsonb, 'selectedAt', '2026-01-01T00:00:01Z', 'durationMs', 0
      )) from jsonb_array_elements(final_questions) entry(value)), 1, 10, '2026-01-01T00:00:00Z'
      from old_catalog
  `);
  await check('guest import filters another content version', async () => {
    const imported = await importSource(versionMember.user.id, initialGuestLesson(asset));
    assert.equal(imported.result.removed, true);
    assert.equal(imported.result.snapshot.sessions.length, 0);
    assert.equal((await snapshot(versionMember.user.id)).sessions.length, 0);
  });

  const stepMember = await createSession('p2-step-reachability');
  const stepClient = client(stepMember.user.id);
  await stepClient.rpc('initialize_learning_state', {});
  await stepClient.rpc('ensure_fundamentals_progress_current_candidate_for_current_user', {
    p_unit_id: unitId,
    p_content_version: contentVersion,
    p_generation: 0,
  });
  const requiredSteps = JSON.parse(
    databaseQuery(
      `select jsonb_agg(value order by (value->>'position')::integer) from jsonb_array_elements((select plan from public.published_fundamentals_catalogs where unit_id = '${unitId}' and content_version = '${contentVersion}')) entry(value) where coalesce((value->>'required')::boolean, false) and value->>'kind' <> 'final'`,
    ),
  ) as Array<{ id: string; kind: 'slide' | 'checkpoint' }>;
  const skipped = requiredSteps[1];
  if (!skipped) throw new Error('production catalog has no second required step');
  await check('noncontiguous step is rejected without mutation', async () => {
    let error: unknown;
    try {
      await stepClient.rpc('record_fundamentals_step_current_candidate', {
        p_unit_id: unitId,
        p_content_version: contentVersion,
        p_kind: skipped.kind,
        p_step_id: skipped.id,
        p_selected: skipped.kind === 'checkpoint' ? [] : null,
        p_expected_revision: 0,
        p_expected_generation: 0,
        p_receipt_id: 'd6000000-0000-4000-8000-000000000001',
        p_duration_ms: 10,
      });
    } catch (caught) {
      error = caught;
    }
    assert.ok(error);
    assert.match(String(error), /not yet reachable/);
    const current = await snapshot(stepMember.user.id);
    assert.deepEqual(current.progress.completedSlideIds, []);
    assert.deepEqual(current.progress.completedCheckpointIds, []);
    assert.equal(current.progress.furthestPlanPosition, 0);
  });

  if (failures.length > 0) {
    console.error(JSON.stringify({ status: 'failed', failures }, null, 2));
    process.exitCode = 1;
  } else {
    console.log('PR225 P2 regression passed');
  }
} finally {
  stopCandidateDatabase();
}
