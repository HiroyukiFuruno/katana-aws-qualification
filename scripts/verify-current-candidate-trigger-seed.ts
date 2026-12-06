import { setupSql, unitId, userId, version } from './current-candidate-member-fixture';
import { psql } from './current-candidate-test-shared';

psql(setupSql);
psql(
  `do $$ declare v jsonb;
   begin
     select snapshot->'legacy'->'sourceSnapshot'->'byVersion' into v
       from public.fundamentals_progress_current_candidate
      where user_id='${userId}' and unit_id='${unitId}';
     if v is null or not (v ? '${version}') then
       raise exception 'legacy sync did not seed published content version';
     end if;
   end $$;`,
);
console.log('legacy sync content version seed passed');
