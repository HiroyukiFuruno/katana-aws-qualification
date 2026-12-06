-- Replace the synthetic guard unit with a tracked historical asset before DROP.
insert into public.published_fundamentals_catalogs(unit_id, content_version, content_hash, plan, final_questions)
values (
  'fundamentals.cloud-concepts',
  'e5817f89fc59b0e0246f866de8461c3a8bb91c6455a5c75df5b04dc443109d7b',
  decode('3972db689202783346910e21fe1ab3fa132875e7ed1267ce85f8d2237e9bfa60', 'hex'),
  '[{"position":0,"kind":"slide","id":"legacy-slide","required":true}]'::jsonb,
  '[{"questionId":"fund-cloud-101","revision":1,"sourceVersion":"2026-11-learning","correctChoiceIds":["A"]},{"questionId":"fund-cloud-102","revision":1,"sourceVersion":"2026-11-learning","correctChoiceIds":["B"]},{"questionId":"fund-cloud-103","revision":1,"sourceVersion":"2026-11-learning","correctChoiceIds":["A","B"]},{"questionId":"fund-cloud-001","revision":2,"sourceVersion":"2026-11-learning","correctChoiceIds":["B"]},{"questionId":"fund-cloud-105","revision":1,"sourceVersion":"2026-11-learning","correctChoiceIds":["C"]},{"questionId":"fund-cloud-106","revision":1,"sourceVersion":"2026-11-learning","correctChoiceIds":["C","D"]},{"questionId":"fund-cloud-002","revision":2,"sourceVersion":"2026-11-learning","correctChoiceIds":["B"]},{"questionId":"fund-cloud-108","revision":1,"sourceVersion":"2026-11-learning","correctChoiceIds":["A","B"]},{"questionId":"fund-cloud-109","revision":1,"sourceVersion":"2026-11-learning","correctChoiceIds":["C","D"]},{"questionId":"fund-cloud-110","revision":1,"sourceVersion":"2026-11-learning","correctChoiceIds":["A"]},{"questionId":"fund-cloud-111","revision":1,"sourceVersion":"2026-11-learning","correctChoiceIds":["A","B"]},{"questionId":"fund-cloud-112","revision":1,"sourceVersion":"2026-11-learning","correctChoiceIds":["B","C"]}]'::jsonb
) on conflict (unit_id, content_version) do nothing;
-- Move the mutually-referencing progress/session pair without violating the
-- immediate composite FK on passed_final_session_id.
update public.fundamentals_unit_progress
   set passed_final_session_id = null,
       passed_at = null
 where user_id = '78787878-7878-4787-8787-787878787878'
   and unit_id = 'fundamentals.cutover-guard';
update public.fundamentals_unit_progress
   set unit_id = 'fundamentals.cloud-concepts',
       content_version = 'e5817f89fc59b0e0246f866de8461c3a8bb91c6455a5c75df5b04dc443109d7b'
 where user_id = '78787878-7878-4787-8787-787878787878'
   and unit_id = 'fundamentals.cutover-guard';
update public.fundamentals_final_sessions
   set unit_id = 'fundamentals.cloud-concepts',
       content_version = 'e5817f89fc59b0e0246f866de8461c3a8bb91c6455a5c75df5b04dc443109d7b'
 where user_id = '78787878-7878-4787-8787-787878787878'
   and unit_id = 'fundamentals.cutover-guard';
update public.fundamentals_final_sessions session
   set question_order = catalog.final_questions,
       responses = (
         select coalesce(jsonb_object_agg((question.ordinality - 1)::text, jsonb_build_object(
           'questionRef', jsonb_build_object(
             'questionId', question.value->>'questionId',
             'revision', (question.value->>'revision')::integer,
             'sourceVersion', question.value->>'sourceVersion'
           ),
           'selected', '[]'::jsonb,
           'selectedAt', session.submitted_at,
           'durationMs', 0
         )), '{}'::jsonb)
         from jsonb_array_elements(catalog.final_questions) with ordinality question(value, ordinality)
       ),
       score = 0,
       passed = false
  from public.published_fundamentals_catalogs catalog
 where session.user_id = '78787878-7878-4787-8787-787878787878'
   and session.unit_id = 'fundamentals.cloud-concepts'
   and session.content_version = catalog.content_version
   and catalog.unit_id = session.unit_id;
update public.fundamentals_unit_progress
   set completed_slide_ids = '["fundamentals.cloud-concepts:intro:orientation:1","fundamentals.cloud-concepts:intro:objectives:1","fundamentals.cloud-concepts:intro:objectives:2","fundamentals.cloud-concepts:section:on-demand:concept:1","fundamentals.cloud-concepts:section:on-demand:concept:2","fundamentals.cloud-concepts:section:on-demand:example:1","fundamentals.cloud-concepts:section:on-demand:example:2","fundamentals.cloud-concepts:section:on-demand:misconception:1","fundamentals.cloud-concepts:section:on-demand:takeaway:1","fundamentals.cloud-concepts:section:shared-responsibility:concept:1","fundamentals.cloud-concepts:section:shared-responsibility:concept:2","fundamentals.cloud-concepts:section:shared-responsibility:example:1","fundamentals.cloud-concepts:section:shared-responsibility:example:2","fundamentals.cloud-concepts:section:shared-responsibility:misconception:1","fundamentals.cloud-concepts:section:shared-responsibility:takeaway:1","fundamentals.cloud-concepts:section:regions-az:concept:1","fundamentals.cloud-concepts:section:regions-az:concept:2","fundamentals.cloud-concepts:section:regions-az:example:1","fundamentals.cloud-concepts:section:regions-az:example:2","fundamentals.cloud-concepts:section:regions-az:misconception:1","fundamentals.cloud-concepts:section:regions-az:takeaway:1","fundamentals.cloud-concepts:section:tradeoffs:concept:1","fundamentals.cloud-concepts:section:tradeoffs:concept:2","fundamentals.cloud-concepts:section:tradeoffs:example:1","fundamentals.cloud-concepts:section:tradeoffs:example:2","fundamentals.cloud-concepts:section:tradeoffs:misconception:1","fundamentals.cloud-concepts:section:tradeoffs:takeaway:1"]'::jsonb,
       completed_checkpoint_ids = '["fundamentals.cloud-concepts:checkpoint:fundamentals.cloud-concepts.checkpoint.on-demand.v1","fundamentals.cloud-concepts:checkpoint:fundamentals.cloud-concepts.checkpoint.shared-responsibility.v1","fundamentals.cloud-concepts:checkpoint:fundamentals.cloud-concepts.checkpoint.regions-az.v1","fundamentals.cloud-concepts:checkpoint:fundamentals.cloud-concepts.checkpoint.tradeoffs.v1"]'::jsonb,
       furthest_plan_position = 31,
       resume_stage = 'result',
       resume_step_id = null
 where user_id = '78787878-7878-4787-8787-787878787878'
   and unit_id = 'fundamentals.cloud-concepts';
delete from public.fundamentals_progress_current_candidate
 where user_id = '78787878-7878-4787-8787-787878787878'
   and unit_id = 'fundamentals.cutover-guard';
set role service_role;
select set_config('request.jwt.claim.role', 'service_role', false);
select public.backfill_fundamentals_progress_current_candidate(0);
select public.audit_fundamentals_progress_current_candidate(0);
reset role;
