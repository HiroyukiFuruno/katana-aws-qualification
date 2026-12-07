import { spawnSync } from 'node:child_process';
import { seedPr254Draft } from './pr254-draft-seed';

function runFixtureSql(statement: string) {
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
      '-c',
      statement,
    ],
    { encoding: 'utf8', env: process.env },
  );
  if (result.status !== 0) throw new Error(result.stderr || 'P1 browser fixture SQL failed');
}

function restoreLegacyTable() {
  runFixtureSql(`do $$ begin
        if to_regclass('public.fundamentals_unit_progress_pr254_fixture') is not null then
          if to_regclass('public.fundamentals_unit_progress') is not null then
            raise exception 'cannot restore fixture: original table already exists';
          end if;
          alter table public.fundamentals_unit_progress_pr254_fixture rename to fundamentals_unit_progress;
        end if;
      end $$;`);
}

export async function handlePr254DraftFixture(request: Request, path: string) {
  if (
    request.method !== 'POST' ||
    !['/test/pr254-draft-seed', '/test/pr254-draft-cleanup', '/test/pr254-draft-inconsistent'].includes(
      path,
    )
  )
    return undefined;
  try {
    if (path === '/test/pr254-draft-cleanup') {
      restoreLegacyTable();
      return new Response(null, { status: 204 });
    }
    const body = (await request.json()) as { userId?: unknown; sessionId?: unknown };
    if (path === '/test/pr254-draft-inconsistent') {
      if (
        typeof body.userId !== 'string' ||
        !/^[0-9a-f-]{36}$/i.test(body.userId) ||
        typeof body.sessionId !== 'string' ||
        !/^[0-9a-f-]{36}$/i.test(body.sessionId)
      )
        throw new Error('Invalid fixture identity.');
      runFixtureSql(`update public.fundamentals_progress_current_candidate set snapshot = jsonb_set(
        snapshot, array['legacy', 'sourceSnapshot', 'byVersion',
          (select content_version from public.fundamentals_final_sessions
           where session_id = '${body.sessionId}'::uuid and user_id = '${body.userId}'::uuid),
          'activeFinalSessionId'], 'null'::jsonb, true)
        where user_id = '${body.userId}'::uuid and unit_id = 'fundamentals.cloud-concepts';`);
      return new Response(null, { status: 204 });
    }
    return Response.json(seedPr254Draft(typeof body.userId === 'string' ? body.userId : ''));
  } catch (error) {
    return new Response(error instanceof Error ? error.message : String(error), { status: 400 });
  }
}
