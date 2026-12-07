import type { Page } from '@playwright/test';
import { fixtureKey, gatewayOrigin } from './settings';

export function currentCandidateSession(page: Page, sessionId: string) {
  return page.evaluate(
    async ({ key, origin, sessionId: targetSessionId }) => {
      const { createAuthClient } = await import('/src/auth/client.ts');
      const auth = createAuthClient({ key, url: origin });
      const { data: sessionData, error: sessionError } = await auth.getSession();
      if (sessionError || !sessionData.session) throw sessionError ?? new Error('Missing session');
      const response = await fetch(
        `${origin}/rest/v1/rpc/load_fundamentals_progress_current_candidate`,
        {
          method: 'POST',
          headers: {
            apikey: key,
            Authorization: `Bearer ${sessionData.session.access_token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ p_expected_generation: 0 }),
        },
      );
      const rows = await response.json();
      const session = rows[0]?.snapshot?.legacy?.finalSessions?.[targetSessionId];
      return {
        status: response.status,
        revision: session?.questionOrder?.[11]?.revision,
        contentVersion: session?.contentVersion,
      };
    },
    { key: fixtureKey('anon'), origin: gatewayOrigin, sessionId },
  );
}
