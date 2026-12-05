import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  compose,
  psql,
  run,
  startCandidateDatabase,
  stopCandidateDatabase,
} from './current-candidate-integration-shared.ts';

function psqlAsDatabaseOwner(input: string) {
  run('docker', [
    ...compose,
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
    '-c',
    'alter role postgres login superuser; grant execute on function public.audit_fundamentals_progress_current_candidate_totals(bigint), public.list_fundamentals_progress_current_candidate_generations(), public.backfill_fundamentals_progress_current_candidate(bigint), public.audit_fundamentals_progress_current_candidate(bigint), public.assert_fundamentals_progress_current_candidate_retirement(bigint) to postgres',
  ]);
  run(
    'docker',
    [
      ...compose,
      'exec',
      '-T',
      'database',
      'psql',
      '-v',
      'ON_ERROR_STOP=1',
      '-U',
      'postgres',
      '-d',
      'kaq_data',
      '-f',
      '-',
    ],
    input,
  );
}

const expected = {
  '202612050006_fundamentals_progress_current_candidate.sql':
    'b249e1e6f356dc6a1d04f7d3ddfd1fa7a0bf20e5ec8fe472ddac6e45a8ca9df4',
  '202612050007_fundamentals_progress_cutover_guard.sql':
    '655c1d0fafcaf6ba6951a1e1436f6455ef5f151653c44ca44f10e8ab42ce1d79',
};
const expectedLedgerHash = '3b7f6fa741cb9fbfd911d44649790b68f52ef60c624195714c2967e08399057f';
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
  psql(
    readFileSync(
      resolve(import.meta.dir, '../test/data/verify-fundamentals-progress-cutover-guard.sql'),
      'utf8',
    ),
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
