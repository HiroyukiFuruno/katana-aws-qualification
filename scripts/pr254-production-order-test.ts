import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { startCandidateDatabase, stopCandidateDatabase } from './current-candidate-integration-shared';
import { psql } from './current-candidate-test-shared';

const prior = [
  '202612050006_fundamentals_progress_current_candidate.sql',
  '202612050007_fundamentals_progress_cutover_guard.sql',
  '202612050008_fundamentals_progress_retirement.sql',
  '202612050009_fundamentals_progress_attempt_watermarks.sql',
  '202612050010_fundamentals_history_version_isolation.sql',
];
const later = [
  '202612070003_fundamentals_progress_shadow_audit_cleanup.sql',
  '202612070004_fundamentals_catalog_content_quality.sql',
  '202612070005_fundamentals_draft_current_migration.sql',
  '202612070006_fundamentals_final_question_order_reconciliation.sql',
];

try {
  await startCandidateDatabase(prior);
  psql(`
insert into auth.users(id, email) values ('71717171-7171-4717-8717-717171717171', 'pr254-order@example.test');
insert into public.learning_state(user_id) values ('71717171-7171-4717-8717-717171717171');
insert into public.fundamentals_unit_progress(user_id, unit_id, content_version)
select '71717171-7171-4717-8717-717171717171', unit_id, content_version
  from public.published_fundamentals_catalogs order by unit_id, published_at desc limit 1;
do $$ begin
  if (select count(*) from public.fundamentals_unit_progress) <> 1 then
    raise exception 'production-order fixture was not seeded';
  end if;
end $$;
set role service_role;
select set_config('request.jwt.claim.role', 'service_role', false);
select public.backfill_fundamentals_progress_current_candidate(0);
select public.audit_fundamentals_progress_current_candidate(0);
select public.retire_fundamentals_progress_current_candidate(0);
reset role;
create table public.pr254_before as
select user_id, unit_id, generation, revision, snapshot, source_watermarks
  from public.fundamentals_progress_current_candidate;
`);
  for (const migration of later) {
    psql(readFileSync(resolve(import.meta.dir, '../supabase/migrations', migration), 'utf8'));
  }
  psql(`
do $$ begin
  if to_regclass('public.fundamentals_unit_progress') is not null
     or (select count(*) from public.fundamentals_progress_current_candidate) <> 1
     or not exists (select 1 from auth.users where id = '71717171-7171-4717-8717-717171717171')
     or exists (select user_id, unit_id, generation, revision, snapshot, source_watermarks
                  from public.fundamentals_progress_current_candidate
                except select * from public.pr254_before)
     or exists (select * from public.pr254_before
                except select user_id, unit_id, generation, revision, snapshot, source_watermarks
                  from public.fundamentals_progress_current_candidate) then
    raise exception 'production-order migration changed retained data';
  end if;
end $$;
drop table public.pr254_before;
`);
  console.log('PR254 migrations applied after retirement and cleanup with retained user progress');
} finally {
  stopCandidateDatabase();
}
