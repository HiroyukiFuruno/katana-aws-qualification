import { expect, test } from '@playwright/test';
import { draftScope } from '../../src/qualificationLearning/qualificationDraftPersistence';
import { qualificationDraftPrefix } from '../../src/qualificationLearning/qualificationDraftReset';
import { acceptTermsIfNeeded } from './course';
import { createSessions, setRealSession } from './sessions';
import { fixtureKey, gatewayOrigin } from './settings';

const checkpoint = '/ja/study/saa-c03/learn/secure-architecture/slides/?step=check%2Fsaa-secure-1';

test('an incompatible stale draft is removed so another tab answer refreshes', async ({ browser }) => {
  const [member] = await createSessions();
  const contexts = await Promise.all([browser.newContext(), browser.newContext()]);
  try {
    const pages = await Promise.all(contexts.map((context) => context.newPage()));
    for (const page of pages) {
      await page.goto('/ja/');
      await page.getByRole('button', { name: '必要なもののみ' }).click();
      await setRealSession(page, member);
    }
    await pages[0].goto(checkpoint);
    await acceptTermsIfNeeded(pages[0]);
    const generation = await pages[0].evaluate(
      async ({ key, origin }) => {
        const auth = await import('/src/auth/client.ts');
        const client = auth.createAuthClient({ key, url: origin });
        const session = await client.getSession();
        if (session.error || !session.data.session) throw session.error ?? new Error('Missing session.');
        const response = await fetch(`${origin}/rest/v1/rpc/initialize_learning_state`, {
          method: 'POST',
          headers: {
            apikey: key,
            Authorization: `Bearer ${session.data.session.access_token}`,
            'Content-Type': 'application/json',
          },
          body: '{}',
        });
        if (!response.ok) throw new Error(`Generation request failed: ${response.status}`);
        return (await response.json()) as number;
      },
      { key: fixtureKey('anon'), origin: gatewayOrigin },
    );
    const scope = draftScope(
      { kind: 'member', userId: member.userId, generation },
      'saa-c03',
      'secure-architecture',
    );
    await pages[0].evaluate(
      ({ key, value }) => {
        sessionStorage.setItem(key, JSON.stringify(value));
      },
      {
        key: `${qualificationDraftPrefix}${scope}`,
        value: {
          version: 1,
          generation,
          drafts: { 'saa-secure-1': { selected: ['a'], submitted: false, signature: 'v1-stale' } },
        },
      },
    );
    await pages[1].goto(checkpoint);
    await acceptTermsIfNeeded(pages[1]);
    await pages[1].locator('input[value="b"]').check();
    await pages[1].getByRole('button', { name: '回答を確認' }).click();
    await expect(pages[1].getByRole('main').getByRole('status')).toHaveText('正解');
    await pages[0].reload();
    await expect(pages[0].getByRole('main').getByRole('status')).toHaveText('正解');
    await expect(pages[0].locator('input[value="b"]')).toBeChecked();
    await expect(pages[0].locator('input[value="a"]')).not.toBeChecked();
  } finally {
    await Promise.all(contexts.map((context) => context.close()));
  }
});
