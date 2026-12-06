export const userId = '97979797-9797-4979-8979-979797979797';
export const sessionId = '96969696-9696-4969-8969-969696969696';
export const passedSessionId = '96969696-9696-4969-8969-969696969697';
export const unitId = 'fundamentals.current-member-candidate';
export const version = 'b'.repeat(64);
const question = {
  id: 'candidate-member-q1',
  revision: 1,
  version,
  category: 'fundamentals',
  requiredChoices: 1,
  selectionPolarity: 'correct' as const,
  correct: ['a'],
  choices: [{ id: 'a' }, { id: 'b' }],
};
export const asset = {
  checkpoints: [
    {
      id: 'candidate-member-checkpoint',
      revision: 1,
      version,
      category: 'fundamentals',
      requiredChoices: 1,
      selectionPolarity: 'correct' as const,
      correct: ['a'],
      explanationRef: 'candidate-member-checkpoint-explanation',
      choices: [{ id: 'a' }, { id: 'b' }],
    },
  ],
  contentHash: 'a'.repeat(64),
  contentVersion: version,
  finalPolicy: {
    attemptScope: 'current-attempt-only' as const,
    passCorrect: 10,
    questionCount: 12,
    ratio: 10 / 12,
  },
  finalQuestions: Array.from({ length: 12 }, (_, i) => ({
    ...question,
    id: i === 0 ? question.id : `candidate-member-q${i + 1}`,
  })),
  steps: [
    { id: 'candidate-member-slide', kind: 'reading' as const },
    {
      id: 'candidate-member-checkpoint',
      kind: 'checkpoint' as const,
      assessmentId: 'candidate-member-checkpoint',
    },
    ...Array.from({ length: 12 }, (_, i) => ({
      id: `candidate-member-final-${i + 1}`,
      kind: 'final' as const,
      assessmentId: i === 0 ? question.id : `candidate-member-q${i + 1}`,
    })),
  ],
  unit: { id: unitId, title: 'candidate member' },
};
export const setupSql = `insert into auth.users(id,email) values ('${userId}','current-candidate-member@example.test');
insert into public.learning_state(user_id) values ('${userId}');
insert into public.published_fundamentals_catalogs(unit_id,content_version,content_hash,plan,final_questions)
values ('${unitId}','${version}',extensions.digest('candidate-member','sha256'),'[{"position":0,"kind":"slide","id":"candidate-member-slide","required":true},{"position":1,"kind":"checkpoint","id":"candidate-member-checkpoint","required":true,"question":{"questionId":"candidate-member-checkpoint","revision":1,"sourceVersion":"${version}","category":"fundamentals","selectionPolarity":"correct","requiredChoices":1,"choiceIds":["a","b"],"correctChoiceIds":["a"],"explanationRef":"candidate-member-checkpoint-explanation"}}]'::jsonb,
  (select jsonb_agg(jsonb_build_object('questionId','candidate-member-q'||n,'revision',1,'sourceVersion','${version}','choiceIds',jsonb_build_array('a','b'),'correctChoiceIds',jsonb_build_array('a'),'requiredChoices',1,'category','fundamentals') order by n) from generate_series(1,12) n));
insert into public.fundamentals_final_sessions(user_id,session_id,unit_id,content_version,catalog_hash,start_hash,question_order,responses,position,state,required_score,revision)
values ('${userId}','${sessionId}','${unitId}','${version}',extensions.digest('candidate-member','sha256'),extensions.digest(jsonb_build_object('unitId','fundamentals.current-member-candidate','contentVersion',repeat('b',64),'catalogHash',encode(extensions.digest('candidate-member','sha256'),'hex'))::text,'sha256'),
  (select jsonb_agg(jsonb_build_object('questionId','candidate-member-q'||n,'revision',1,'sourceVersion','${version}','choiceIds',jsonb_build_array('a','b'),'correctChoiceIds',jsonb_build_array('a'),'requiredChoices',1,'category','fundamentals') order by n) from generate_series(1,12) n), '{}'::jsonb,0,'draft',10,0);
insert into public.fundamentals_final_sessions(user_id,session_id,unit_id,content_version,catalog_hash,start_hash,question_order,responses,position,state,score,passed,required_score,started_at,submitted_at,submitted_received_at,revision,submission_hash)
values ('${userId}','${passedSessionId}','${unitId}','${version}',extensions.digest('candidate-member','sha256'),extensions.digest('candidate-member-passed','sha256'),
  (select jsonb_agg(jsonb_build_object('questionId','candidate-member-q'||n,'revision',1,'sourceVersion','${version}','choiceIds',jsonb_build_array('a','b'),'correctChoiceIds',jsonb_build_array('a'),'requiredChoices',1,'category','fundamentals') order by n) from generate_series(1,12) n),
  (select jsonb_object_agg(n::text,jsonb_build_object('questionRef',jsonb_build_object('questionId','candidate-member-q'||(n + 1),'revision',1,'sourceVersion','${version}'),'selected',jsonb_build_array('a'),'selectedAt','2026-01-01T00:00:00.123456Z','durationMs',10)) from generate_series(0,11) n),
  11,'submitted',12,true,10,'2026-01-01T00:00:00.123456Z','2026-01-01T00:10:00.123456Z','2026-01-01T00:10:00.123456Z',12,extensions.digest('candidate-member-passed','sha256'));
insert into public.fundamentals_unit_progress(user_id,unit_id,content_version,completed_slide_ids,completed_checkpoint_ids,furthest_plan_position,resume_stage,active_final_session_id,passed_final_session_id,passed_at,revision)
values ('${userId}','${unitId}','${version}','["candidate-member-slide"]'::jsonb,'["candidate-member-checkpoint"]'::jsonb,2,'final','${sessionId}','${passedSessionId}','2026-01-01T00:10:00.123456Z',1);
select set_config('request.jwt.claims','{"sub":"${userId}","role":"authenticated"}',false);
`;
