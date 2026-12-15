import { expect, type Page, test } from '@playwright/test';
import { messages } from '../../src/messages';
import { savedPlan } from './calendar-return-plan';
import { acceptTermsIfNeeded } from './course';
import { createSessions, setRealSession } from './sessions';

const t = messages.ja;
const planPath = '/ja/dashboard/plan/';
const returnKey = 'kaq.calendar.authorization.return.v1';
const callbackKey = 'kaq.calendar.authorization.callback.v1';

async function createSavedPlan(page: Page, user: Awaited<ReturnType<typeof createSessions>>[number]) {
  await page.addInitScript(
    ({ returnKey: key, callbackKey: marker, connected }) => {
      if (!connected && location.hash === '#calendar-connected' && sessionStorage.getItem(key)) {
        sessionStorage.setItem(marker, String(Date.now()));
      }
    },
    { returnKey, callbackKey, connected: process.env.VITE_CALENDAR_PROVIDER_CONNECTIONS === 'true' },
  );
  await page.goto(planPath);
  await page.getByRole('button', { name: t.cookieNecessary, exact: true }).click();
  await setRealSession(page, user);
  await reloadAuthenticatedPlan(page);
  await acceptTermsIfNeeded(page);
  await page.getByRole('combobox', { name: t.learningPlanCertification }).selectOption('clf-c02');
  await page.getByLabel(t.learningPlanStart).fill('2027-01-04');
  await page.getByRole('button', { name: t.learningPlanCreate, exact: true }).click();
  const result = page.locator('.learning-plan-result');
  await result.getByRole('button', { name: t.learningPlanSave, exact: true }).click();
  await expect(result.getByText(t.learningPlanSaved, { exact: true })).toBeVisible();
  return result;
}

async function reloadAuthenticatedPlan(page: Page) {
  const userResponse = page.waitForResponse(
    (response) => response.request().method() === 'GET' && response.url().endsWith('/auth/v1/user'),
  );
  await page.reload();
  expect((await userResponse).ok()).toBe(true);
}

async function seedReturn(page: Page, value: Record<string, unknown>) {
  await page.evaluate(
    ({ returnKey: key, value: entry }) => {
      sessionStorage.setItem(key, JSON.stringify({ ...entry, savedAt: Date.now() }));
    },
    { returnKey, value },
  );
}

test('認可復帰後に同じ会員のplan選択と日時を復元し、送信を開始しない', async ({ browser }) => {
  const [member] = await createSessions();
  const context = await browser.newContext({ timezoneId: 'Asia/Tokyo', locale: 'ja-JP' });
  const page = await context.newPage();
  try {
    const result = await createSavedPlan(page, member);
    const plan = await savedPlan(page, member.accessToken);
    const selected = plan.items.slice(0, 2);
    const requests: string[] = [];
    page.on('request', (request) => {
      if (!request.url().includes('/functions/v1/calendar')) return;
      const body = request.postDataJSON() as { action?: unknown } | null;
      if (body?.action === 'deliver') requests.push(request.url());
    });
    await seedReturn(page, {
      accountId: member.userId,
      certificationId: 'clf-c02',
      revision: plan.revision,
      selected,
      mode: { kind: 'timed', time: '19:00', timeZone: 'Asia/Tokyo' },
      locale: 'ja',
      provider: 'google',
    });
    await page.locator('.plan-calendar summary').click();
    expect(await page.evaluate((key) => sessionStorage.getItem(key), callbackKey)).toBeNull();
    await page.evaluate(() =>
      history.replaceState(history.state, '', `${location.pathname}#calendar-connected`),
    );
    await reloadAuthenticatedPlan(page);

    if (process.env.VITE_CALENDAR_PROVIDER_CONNECTIONS === 'true') {
      await expect(
        page.getByRole('status').filter({ hasText: t.learningPlanCalendarConnected }),
      ).toBeVisible();
    }
    const restored = page.locator('.plan-calendar');
    const summary =
      process.env.VITE_CALENDAR_PROVIDER_CONNECTIONS === 'true'
        ? t.learningPlanCalendarActions
        : t.learningPlanCalendarExport;
    await expect(restored.locator('summary')).toHaveText(summary);
    await expect(restored.getByRole('radio', { name: t.learningPlanCalendarTimed })).toBeChecked();
    await expect(restored.getByLabel(t.learningPlanCalendarTime)).toHaveValue('19:00');
    await expect(restored.getByLabel(t.learningPlanCalendarTimeZone)).toHaveValue('Asia/Tokyo');
    await expect(restored.getByRole('checkbox', { checked: true })).toHaveCount(2);
    await expect(restored.getByRole('button', { name: t.learningPlanCalendarDownload })).toBeEnabled();
    expect(requests).toEqual([]);
    await expect(result).toBeVisible();
  } finally {
    await context.close();
  }
});

test('通常再訪・古いrevision・別会員の復帰記録は選択を復元しない', async ({ browser }) => {
  const [member] = await createSessions();
  const context = await browser.newContext({ timezoneId: 'Asia/Tokyo', locale: 'ja-JP' });
  const page = await context.newPage();
  try {
    await createSavedPlan(page, member);
    const plan = await savedPlan(page, member.accessToken);
    const seed = (accountId: string, revision: number) => ({
      accountId,
      certificationId: 'clf-c02',
      revision,
      selected: plan.items.slice(0, 1),
      mode: { kind: 'all-day' },
      locale: 'ja',
      provider: 'google',
    });

    await page.reload();
    await expect(page.locator('.plan-calendar')).toHaveCount(0);

    await seedReturn(page, seed(member.userId, plan.revision + 1));
    await page.evaluate(() =>
      history.replaceState(history.state, '', `${location.pathname}#calendar-connected`),
    );
    await page.reload();
    await expect(page.locator('.plan-calendar')).toHaveCount(0);

    await seedReturn(page, seed('00000000-0000-4000-8000-000000000000', plan.revision));
    await page.evaluate(() =>
      history.replaceState(history.state, '', `${location.pathname}#calendar-connected`),
    );
    await page.reload();
    await expect(page.locator('.plan-calendar')).toHaveCount(0);
  } finally {
    await context.close();
  }
});
