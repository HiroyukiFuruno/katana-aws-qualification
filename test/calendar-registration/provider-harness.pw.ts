import { expect, test } from '@playwright/test';

test('connected provider only reads calendars and does not deliver on display', async ({ page }) => {
  await page.goto('/test/calendar-registration/provider-harness.html');
  await expect(page.getByText('{provider} is connected')).toBeVisible();
  await expect
    .poll(() => page.evaluate(() => window.providerHarness.calls.filter((x) => x === 'deliver').length))
    .toBe(0);
  await expect
    .poll(() =>
      page.evaluate(() => window.providerHarness.calls.filter((x) => x === 'calendars').length),
    )
    .toBe(1);
  await expect
    .poll(() => page.evaluate(() => window.providerHarness.calls.filter((x) => x === 'deliver').length))
    .toBe(0);
});

test('Google login hides Outlook from normal choices but keeps management', async ({ page }) => {
  await page.goto('/test/calendar-registration/provider-harness.html?scenario=google');
  await expect(page.getByText('Microsoft Outlook Calendar')).toBeHidden();
  await page.getByText('Use another calendar').click();
  await expect(page.locator('details.plan-calendar-secondary button')).toBeVisible();
  await page.getByText('Manage calendar connections').click();
  await expect(page.getByText('Microsoft Outlook Calendar')).toBeVisible();
});

test('restored Outlook provider wins over Google login after OAuth return', async ({ page }) => {
  await page.goto('/test/calendar-registration/provider-harness.html?scenario=google&preferred=outlook');
  await expect
    .poll(() => page.evaluate(() => window.providerHarness.calls.includes('calendars:outlook')))
    .toBe(true);
  await expect
    .poll(() => page.evaluate(() => window.providerHarness.calls.includes('calendars:google')))
    .toBe(false);
});

test('GitHub login keeps both unconnected providers selectable', async ({ page }) => {
  await page.goto('/test/calendar-registration/provider-harness.html?scenario=github');
  await expect(page.getByRole('button', { name: 'Connect {provider}' })).toHaveCount(2);
});

test('multiple calendars require a destination selection', async ({ page }) => {
  await page.goto('/test/calendar-registration/provider-harness.html?scenario=multiple');
  await expect
    .poll(() =>
      page.evaluate(() => window.providerHarness.calls.filter((x) => x === 'calendars').length),
    )
    .toBe(1);
  await expect(page.getByRole('combobox')).toBeVisible();
  await expect(page.getByRole('button', { name: /confirm/ })).toHaveCount(0);
});

test('availability failure can retry without losing plan selection or time', async ({ page }) => {
  await page.goto('/test/calendar-registration/provider-harness.html?scenario=retry');
  await expect(page.getByRole('alert')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Retry' })).toBeVisible();
  await expect(page.getByTestId('selected-plan')).toHaveText('lesson-1');
  await expect(page.getByTestId('selected-time')).toHaveText('09:00 Asia/Tokyo');
  await page.getByRole('button', { name: 'Retry' }).click();
  await expect(page.getByText('{provider} is connected')).toBeVisible();
  await expect
    .poll(() =>
      page.evaluate(() => window.providerHarness.calls.filter((x) => x === 'availability').length),
    )
    .toBe(2);
  await expect(page.getByTestId('selected-plan')).toHaveText('lesson-1');
  await expect(page.getByTestId('selected-time')).toHaveText('09:00 Asia/Tokyo');
  await expect
    .poll(() => page.evaluate(() => window.providerHarness.calls.filter((x) => x === 'deliver').length))
    .toBe(0);
});

test('reauthorization preserves the pending return before starting OAuth', async ({ page }) => {
  await page.goto('/test/calendar-registration/provider-harness.html?scenario=reauth');
  await expect(page.getByRole('button', { name: /Reconnect/ })).toBeVisible();
  await page.getByRole('button', { name: /Reconnect/ }).click();
  await expect
    .poll(() =>
      page.evaluate(
        () => window.providerHarness.calls.filter((x) => x === 'beforeAuthorize:google').length,
      ),
    )
    .toBe(1);
  await expect
    .poll(() =>
      page.evaluate(() => window.providerHarness.calls.filter((x) => x === 'start:google:force').length),
    )
    .toBe(1);
});

test('owner-only reauthorization starts with consent after a disconnected link', async ({ page }) => {
  await page.goto('/test/calendar-registration/provider-harness.html?scenario=ownerReauth');
  await page.getByRole('button', { name: 'Connect {provider}' }).click();
  await expect
    .poll(() =>
      page.evaluate(() => window.providerHarness.calls.filter((x) => x === 'start:google:force').length),
    )
    .toBe(1);
});

test('stale connection refreshes calendars without auto-delivering', async ({ page }) => {
  await page.goto('/test/calendar-registration/provider-harness.html?scenario=stale');
  const action = page.getByRole('button', { name: 'Add activities to a calendar' });
  await action.click();
  await expect(page.getByRole('alert')).toBeVisible();
  await expect
    .poll(() =>
      page.evaluate(() => window.providerHarness.calls.filter((x) => x === 'calendars').length),
    )
    .toBe(2);
  await expect(action).toBeVisible();
  expect(
    await page.evaluate(() => window.providerHarness.calls.filter((x) => x === 'deliver').length),
  ).toBe(1);
  await action.click();
  await expect
    .poll(() => page.evaluate(() => window.providerHarness.calls.filter((x) => x === 'deliver').length))
    .toBe(2);
});

test('stale connection keeps the selected calendar when it still exists', async ({ page }) => {
  await page.goto('/test/calendar-registration/provider-harness.html?scenario=stale-multiple');
  await expect(page.getByRole('combobox')).toBeVisible();
  await page.getByRole('combobox').selectOption('c2');
  await page.getByRole('button', { name: 'Add activities to a calendar' }).click();
  await expect(page.getByRole('alert')).toBeVisible();
  await expect(page.getByRole('combobox')).toHaveValue('c2');
});

test('stale connection requires re-selection when the selected calendar disappears', async ({
  page,
}) => {
  await page.goto('/test/calendar-registration/provider-harness.html?scenario=stale-missing');
  await expect(page.getByRole('combobox')).toBeVisible();
  await page.getByRole('combobox').selectOption('c2');
  await page.getByRole('button', { name: 'Add activities to a calendar' }).click();
  await expect(page.getByRole('alert')).toBeVisible();
  await expect(page.getByRole('combobox')).toHaveValue('');
  await expect(page.getByRole('button', { name: 'Add activities to a calendar' })).toHaveCount(0);
  await page.getByRole('combobox').selectOption('c1');
  await expect(page.getByRole('button', { name: 'Add activities to a calendar' })).toBeVisible();
});

test('stale selection is never restored across providers with the same calendar id', async ({
  page,
}) => {
  await page.goto('/test/calendar-registration/provider-scope-harness.html');
  await expect(page.getByTestId('provider-scope-selection')).toHaveCount(0);
});
