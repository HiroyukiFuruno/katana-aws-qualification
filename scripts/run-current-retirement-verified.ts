import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  psql,
  startCandidateDatabase,
  stopCandidateDatabase,
} from './current-candidate-integration-shared.ts';
import { psqlAsDatabaseOwner } from './current-candidate-test-shared';

const expected = {
  '202612050006_fundamentals_progress_current_candidate.sql':
    '52d4bd14aa2524c6b4a56f93a82fa2a08b1a63767ed8b8f1087c7a3708028ac9',
  '202612050007_fundamentals_progress_cutover_guard.sql':
    '1f8d94913bdd77a8a9330ad6de28d3bfd92470a3480c0defab8ab0c66c34491f',
  '202612050008_fundamentals_progress_retirement.sql':
    '30f41f1055d8e743dfd28a6e9e719cdd885fa925775927d235a22a0bc0a79329',
};
const expectedLedgerHash = 'ae65eecf51552539aebc38b052212fa3f003a888656e73a22a92fc3dac536984';
for (const [name, hash] of Object.entries(expected)) {
  const actual = createHash('sha256')
    .update(readFileSync(resolve(import.meta.dir, '../supabase/migrations', name)))
    .digest('hex');
  if (actual !== hash) throw new Error(`migration source drift: ${name}`);
}
const ledgerHash = createHash('sha256')
  .update(readFileSync(resolve(import.meta.dir, 'data-migrations.ts')))
  .digest('hex');
if (ledgerHash !== expectedLedgerHash) throw new Error('migration ledger source drift');
try {
  await startCandidateDatabase(Object.keys(expected));
  psql(`do $$
  begin
    if to_regclass('public.fundamentals_progress_current_candidate') is null
       or to_regclass('public.fundamentals_progress_current_candidate_receipt') is null
       or to_regclass('public.fundamentals_progress_current_candidate_cutover') is null then
      raise exception 'candidate schema contract is incomplete';
    end if;
    if to_regprocedure('public.load_fundamentals_progress_current_candidate(bigint)') is null
       or to_regprocedure('public.save_fundamentals_progress_current_candidate(text,jsonb,bigint,uuid)') is null
       or to_regprocedure('public.reset_my_learning_data(bigint)') is null
       or to_regprocedure('public.audit_fundamentals_progress_current_candidate(bigint)') is null then
      raise exception 'candidate RPC contract is incomplete';
    end if;
    if not has_function_privilege('authenticated', 'public.load_fundamentals_progress_current_candidate(bigint)', 'execute')
       or not has_function_privilege('authenticated', 'public.save_fundamentals_progress_current_candidate(text,jsonb,bigint,uuid)', 'execute')
       or not has_function_privilege('authenticated', 'public.reset_my_learning_data(bigint)', 'execute') then
      raise exception 'authenticated candidate RPC grant drift';
    end if;
    if has_function_privilege('anon', 'public.load_fundamentals_progress_current_candidate(bigint)', 'execute')
       or has_function_privilege('anon', 'public.save_fundamentals_progress_current_candidate(text,jsonb,bigint,uuid)', 'execute')
       or has_function_privilege('anon', 'public.audit_fundamentals_progress_current_candidate(bigint)', 'execute') then
      raise exception 'anon candidate RPC grant drift';
    end if;
  end $$;`);
  psqlAsDatabaseOwner(
    readFileSync(
      resolve(import.meta.dir, '../test/data/verify-fundamentals-progress-cutover-guard.sql'),
      'utf8',
    ),
    'grant execute on function public.audit_fundamentals_progress_current_candidate_totals(bigint), public.list_fundamentals_progress_current_candidate_generations(), public.backfill_fundamentals_progress_current_candidate(bigint), public.audit_fundamentals_progress_current_candidate(bigint), public.assert_fundamentals_progress_current_candidate_retirement(bigint) to postgres',
  );
  psqlAsDatabaseOwner(
    readFileSync(
      resolve(import.meta.dir, '../test/data/verify-fundamentals-progress-retirement-all.sql'),
      'utf8',
    ),
  );
  console.log('verified current candidate retirement passed');
} finally {
  stopCandidateDatabase();
}
