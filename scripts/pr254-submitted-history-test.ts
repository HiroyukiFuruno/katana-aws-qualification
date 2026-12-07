import { expect } from 'bun:test';
import { gradeLessonFinal, lessonQuestionRef } from '../src/fundamentals/state/grade';
import { psql } from './current-candidate-test-shared';
import { asset, client, sql, userId } from './verify-pr225-historical-legacy-load-fixture';

export const passedResponses = Object.fromEntries(
  asset.finalQuestions.map((question, position) => [
    position,
    {
      questionRef: lessonQuestionRef(question),
      selected: question.correct,
      selectedAt: '2026-01-02T00:00:00.000000Z',
      durationMs: 20,
    },
  ]),
);

export const failedResponses = Object.fromEntries(
  asset.finalQuestions.map((question, position) => {
    const incorrect = question.choices.find((choice) => !question.correct.includes(choice.id));
    if (!incorrect) throw new Error(`Missing incorrect choice in fixture question ${question.id}.`);
    return [
      position,
      {
        questionRef: lessonQuestionRef(question),
        selected:
          position < 4
            ? [incorrect.id, ...question.correct.slice(0, question.requiredChoices - 1)]
            : question.correct,
        selectedAt: '2026-01-01T00:30:00.000000Z',
        durationMs: 20,
      },
    ];
  }),
);

export async function verifySubmittedHistory(
  unitId: string,
  oldVersion: string,
  currentVersion: string,
) {
  await client.rpc('ensure_fundamentals_progress_current_candidate_for_current_user', {
    p_unit_id: unitId,
    p_content_version: oldVersion,
    p_generation: 0,
  });
  const history = await client.rpc<Array<Record<string, unknown>>>(
    'load_fundamentals_history_summaries_current_candidate',
    { p_current_units: [{ unitId, contentVersion: currentVersion }], p_expected_generation: 0 },
  );
  expect(history).toEqual(
    expect.arrayContaining([
      expect.objectContaining({
        unitId,
        contentVersion: oldVersion,
        latestScore: 12,
        activeFinalSessionId: null,
      }),
    ]),
  );
  expect(
    new Date(
      String(
        history.find((row) => row.unitId === unitId && row.contentVersion === oldVersion)?.passedAt,
      ),
    ).toISOString(),
  ).toBe('2026-01-01T01:00:00.000Z');
  psql(`
do $$ begin
  if not exists (
    select 1 from public.fundamentals_progress_current_candidate
     where user_id = ${sql(userId)} and unit_id = ${sql(unitId)}
       and snapshot #>> array['legacy','sourceSnapshot','byVersion',${sql(oldVersion)},'activeFinalSessionId'] is null
       and snapshot #>> array['legacy','sourceSnapshot','byVersion',${sql(oldVersion)},'passedFinalSessionId'] = '65656565-6565-4656-8656-656565656565'
       and snapshot #>> array['legacy','sourceSnapshot','byVersion',${sql(currentVersion)},'activeFinalSessionId'] = '62626262-6262-4626-8626-626262626262'
       and snapshot #> array['legacy','sourceSnapshot','sourceVersions'] ? ${sql(oldVersion)}
  ) or not exists (
    select 1 from public.fundamentals_final_sessions
     where user_id = ${sql(userId)} and session_id = '65656565-6565-4656-8656-656565656565'
       and content_version = ${sql(oldVersion)} and state = 'submitted' and score = 12 and passed
  ) then raise exception 'submitted history or migrated draft was not preserved'; end if;
end $$;
`);
}

export async function verifyFailedSubmittedHistory(
  unitId: string,
  oldVersion: string,
  currentVersion: string,
) {
  expect(gradeLessonFinal(asset.finalQuestions, failedResponses)).toMatchObject({
    score: 8,
    passed: false,
  });
  await client.rpc('ensure_fundamentals_progress_current_candidate_for_current_user', {
    p_unit_id: unitId,
    p_content_version: oldVersion,
    p_generation: 0,
  });
  const history = await client.rpc<Array<Record<string, unknown>>>(
    'load_fundamentals_history_summaries_current_candidate',
    {
      p_current_units: [{ unitId, contentVersion: currentVersion }],
      p_expected_generation: 0,
    },
  );
  expect(history).toEqual(
    expect.arrayContaining([
      expect.objectContaining({ unitId, contentVersion: oldVersion, latestScore: 8, passedAt: null }),
    ]),
  );
  const oldSnapshot = await client.rpc<Record<string, unknown>>('load_fundamentals_snapshot', {
    p_unit_id: unitId,
    p_content_version: oldVersion,
    p_expected_generation: 0,
  });
  const failed = (oldSnapshot.sessions as Array<Record<string, unknown>>).find(
    (session) => session.sessionId === '69696969-6969-4696-8696-696969696969',
  );
  if (!failed) throw new Error('Failed submitted session is missing.');
  expect(failed).toMatchObject({ state: 'submitted', score: 8, passed: false });
  expect(failed.responses).toEqual(failedResponses);
  psql(
    `do $$ begin
      if not exists (select 1 from public.fundamentals_final_sessions where user_id = ${sql(userId)} and session_id = '69696969-6969-4696-8696-696969696969' and content_version = ${sql(oldVersion)} and state = 'submitted' and score = 8 and passed = false and responses = ${sql(JSON.stringify(failedResponses))}::jsonb)
         or not exists (select 1 from public.fundamentals_final_sessions where user_id = ${sql(userId)} and session_id = '68686868-6868-4686-8686-686868686868' and content_version = ${sql(currentVersion)} and state = 'draft')
         or not exists (select 1 from public.fundamentals_progress_current_candidate where user_id = ${sql(userId)} and unit_id = ${sql(unitId)} and snapshot #>> array['legacy','sourceSnapshot','byVersion',${sql(currentVersion)},'activeFinalSessionId'] = '68686868-6868-4686-8686-686868686868' and snapshot #>> array['legacy','sourceSnapshot','byVersion',${sql(oldVersion)},'activeFinalSessionId'] is null)
      then raise exception 'failed-only history or migrated draft was not preserved'; end if;
    end $$;`,
  );
}
