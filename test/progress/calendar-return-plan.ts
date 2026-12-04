import type { Page } from '@playwright/test';
import { fixtureKey, gatewayOrigin } from './settings';

export async function savedPlan(page: Page, accessToken: string) {
  const values = await page.evaluate(
    async ({ rest, key, accessToken }) => {
      const headers = {
        apikey: key,
        Authorization: `Bearer ${accessToken}`,
        'content-type': 'application/json',
      };
      const initialized = await fetch(`${rest}/rest/v1/rpc/initialize_learning_state`, {
        method: 'POST',
        headers,
        body: '{}',
      });
      const generation = await initialized.json();
      const response = await fetch(`${rest}/rest/v1/rpc/list_learning_plans`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ p_expected_generation: generation }),
      });
      if (!response.ok) throw new Error(`Could not read saved plan: ${response.status}`);
      const plans = (await response.json()) as Array<Record<string, unknown>>;
      const plan = plans.find((item) => item.certificationId === 'clf-c02');
      if (!plan) throw new Error('Saved plan was not returned');
      return {
        revision: plan.revision as number,
        items: (plan.items as Array<{ id: string }>).map(({ id }) => id),
      };
    },
    { rest: gatewayOrigin, key: fixtureKey('anon'), accessToken },
  );
  if (!Number.isSafeInteger(values.revision)) throw new Error('Saved plan revision is not an integer');
  if (!values.items.length) throw new Error('Saved plan has no activities');
  return values;
}
