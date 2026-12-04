import { expect, test } from 'bun:test';
import { createOutlookAdapter } from '../supabase/functions/calendar/outlook.ts';

const config = {
  clientId: 'fixture-client',
  clientSecret: 'fixture-secret',
  redirectUri: 'https://kaq.example/calendar-authorization/outlook/',
  audience: 'consumers' as const,
};

test('Outlook renews consent after string OAuth errors and keeps Graph errors distinct', async () => {
  const invalidGrant = createOutlookAdapter(config, async () =>
    Response.json({ error: 'invalid_grant' }, { status: 400 }),
  );
  expect(await invalidGrant.refresh('fixture-refresh')).toEqual({ kind: 'reauthorization-required' });
  expect(
    await invalidGrant.exchangeCode({ code: 'fixture-code', codeVerifier: 'fixture-verifier' }),
  ).toEqual({ kind: 'reauthorization-required' });
  const interactionRequired = createOutlookAdapter(config, async () =>
    Response.json({ error: 'interaction_required' }, { status: 400 }),
  );
  expect(await interactionRequired.refresh('fixture-refresh')).toEqual({
    kind: 'reauthorization-required',
  });
  const graph = createOutlookAdapter(config, async () =>
    Response.json({ error: { code: 'ErrorAccessDenied' } }, { status: 403 }),
  );
  expect(await graph.listCalendars('fixture-access')).toEqual({ kind: 'forbidden' });
});
