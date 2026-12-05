import { expect, test } from '@playwright/test';
import { localePath, locales } from '../../src/locales';
import { messages } from '../../src/messages';
import { acceptTermsIfNeeded } from './course';

test.use({ viewport: { width: 320, height: 700 } });

test('make a plan with only the qualification and start date, then refine its dates', async ({
  page,
}) => {
  const t = messages.ja;
  await page.goto('/ja/dashboard/');
  await acceptTermsIfNeeded(page);
  await page.getByRole('button', { name: t.cookieNecessary, exact: true }).click();
  await page.getByRole('link', { name: t.learningPlanTitle, exact: true }).click();
  await expect(page).toHaveURL('/ja/dashboard/plan/');
  await page.getByLabel(t.learningPlanCertification).selectOption('soa-c03');
  await page.getByLabel(t.learningPlanStart).fill('2027-01-04');
  const submit = page.getByRole('button', { name: t.learningPlanCreate, exact: true });
  await submit.click();
  const result = page.locator('.learning-plan-result');
  await expect(result.getByRole('link', { name: t.milestoneKindMockExam, exact: true })).toHaveAttribute(
    'href',
    '/ja/study/soa-c03/?mode=exam',
  );
  await expect(result.locator('time[datetime="2027-01-04"]')).toBeVisible();
  await expect(
    result.locator('a[href="/ja/study/applied/services/ecs-task-revision-diagnosis/slides/"]'),
  ).toBeVisible();

  await page.getByText(t.learningPlanOptions, { exact: true }).click();
  await page.getByLabel(t.learningPlanDayOff).fill('2027-01-04');
  await page.getByLabel(t.learningPlanDeadline).fill('2027-01-05');
  await submit.click();
  await expect(result.getByText(t.learningPlanMissedDeadline, { exact: true })).toBeVisible();
  await expect(result.locator('time[datetime="2027-01-04"]')).toHaveCount(0);
  await page.getByLabel(t.learningPlanHours).fill('0.5');
  await submit.click();
  await expect(page.getByRole('alert')).toContainText('週に使える時間を増やしてください');
});

test('advanced networking exposes the conflicting AWS dates beside its usable study plan', async ({
  page,
}) => {
  const t = messages.ja;
  await page.goto('/ja/dashboard/plan/');
  await acceptTermsIfNeeded(page);
  await page.getByRole('button', { name: t.cookieNecessary, exact: true }).click();
  await page.getByLabel(t.learningPlanCertification).selectOption('ans-c01');
  await page.getByLabel(t.learningPlanStart).fill('2027-01-04');
  await page.getByRole('button', { name: t.learningPlanCreate, exact: true }).click();
  await expect(page.getByText(t.learningPlanDateConflict, { exact: false })).toBeVisible();
  await expect(page.getByRole('link', { name: /日本語の案内/u })).toHaveAttribute('hreflang', 'ja');
  await expect(page.getByRole('link', { name: /英語の案内/u })).toHaveAttribute('hreflang', 'en');
  await expect(page.getByText(t.learningPlanNoApplied, { exact: true })).toBeVisible();
  await expect(page.getByText(t.learningPlanAfterExamDates, { exact: true })).toBeVisible();
  await page.getByText(t.learningPlanEstimateSources, { exact: true }).click();
  await expect(page.getByText(/模試はKAQの制限時間である170分/u)).toBeVisible();
});

for (const locale of locales) {
  test(`plan controls, translated results, and worksheet links fit at 320px in ${locale}`, async ({
    page,
  }) => {
    const t = messages[locale];
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto(localePath(locale, 'dashboard'));
    await acceptTermsIfNeeded(page);
    await page.getByRole('link', { name: t.learningPlanTitle, exact: true }).click();
    await expect(page).toHaveURL(localePath(locale, 'dashboard/plan'));
    await page.getByRole('button', { name: t.cookieNecessary, exact: true }).click();
    await page.getByLabel(t.learningPlanCertification).selectOption('clf-c02');
    await page.getByLabel(t.learningPlanStart).fill('2027-01-04');
    const submit = page.getByRole('button', { name: t.learningPlanCreate, exact: true });
    const bounds = await submit.boundingBox();
    expect(bounds?.height).toBeGreaterThanOrEqual(44);
    expect(bounds?.width).toBeGreaterThan(230);
    await submit.click();
    const result = page.locator('.learning-plan-result');
    await expect(result.getByText(t.learningPlanNoApplied, { exact: true })).toBeVisible();
    await expect(page).toHaveTitle(`${t.learningPlanTitle} | ${t.siteName}`);
    const mock = result.getByRole('link', { name: t.milestoneKindMockExam, exact: true });
    await expect(mock).toHaveAttribute('href', `${localePath(locale, 'study/clf-c02')}?mode=exam`);
    await mock.focus();
    await expect(mock).toBeFocused();
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  });
}
