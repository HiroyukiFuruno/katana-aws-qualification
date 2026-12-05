import { expect, test } from '@playwright/test';
import { dateInTimezone } from '../../src/milestones/dates';
import {
  allowDashboardGuestStorage,
  saveMemberDashboardAttempts,
  seedGuestDashboardAttempts,
  dashboardText as t,
} from './dashboard.helpers';
import { acceptTermsIfNeeded } from './fundamentals.helpers';
import { addMilestone } from './milestones.helpers';
import { activeUserId, createSessions, setRealSession } from './sessions';

test.use({ viewport: { width: 320, height: 700 } });
test('next action respects guest consent and connects a real incorrect answer to review', async ({
  page,
}) => {
  await page.goto('/ja/dashboard/');
  const next = page.getByRole('region', { name: t.dashboardRecommendationTitle });
  const overview = page.getByRole('region', { name: t.dashboardOverviewTitle });
  await expect(next).toHaveCount(0);
  await expect(overview).toHaveCount(0);
  await allowDashboardGuestStorage(page);
  await expect(next.getByRole('link', { name: t.dashboardRecommendationStart })).toBeVisible();
  await expect(overview.getByText(t.dashboardOverviewEmpty)).toBeVisible();
  await expect(overview.getByRole('heading', { level: 3 })).toHaveCount(0);
  await seedGuestDashboardAttempts(page);
  await page.evaluate(async () => {
    const { loadQuestions } = await import('/src/questions.ts');
    const { makeAttempt } = await import('/src/attempts.ts');
    const key = 'saa-study.attempts.v1';
    const history = JSON.parse(localStorage.getItem(key) ?? '[]') as Parameters<typeof makeAttempt>[0];
    const questions = await loadQuestions('courses/saa-c03/questions.json');
    const old = questions.find(
      (question) =>
        !question.format &&
        !history.some((entry) => entry.questionId === question.id) &&
        question.choices.some((choice) => !question.correct.includes(choice.id)),
    );
    const wrong = old?.choices.find((choice) => !old.correct.includes(choice.id));
    if (!old || !wrong) throw new Error('Missing older review fixture.');
    history.push(
      makeAttempt(
        history,
        old,
        [wrong.id],
        'study',
        1000,
        new Date(Date.now() - 60 * 86400000).toISOString(),
      ),
    );
    localStorage.setItem(key, JSON.stringify(history));
  });
  await page.reload();
  const daily = overview.getByRole('region', { name: t.dashboardOverviewDaily });
  const certifications = overview.getByRole('region', { name: t.dashboardOverviewCertifications });
  const topics = overview.getByRole('region', { name: t.dashboardOverviewAccuracy });
  await expect(daily.getByText('2問に回答')).toBeVisible();
  await expect(certifications.getByText('2', { exact: true })).toBeVisible();
  await expect(topics.locator('li')).not.toHaveCount(0);
  await expect(topics.getByText(/問中[01]問正解/u).first()).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  const review = next.getByRole('link', { name: t.review, exact: true });
  await expect(review).toHaveAttribute('href', '/ja/study/saa-c03/?mode=review');
  await expect(next.getByText('この集計期間の復習候補は1件です。')).toBeHidden();
  await next.getByText(t.dashboardRecommendationEvidence, { exact: true }).click();
  await expect(next).toContainText('2回回答し、1回正答しました。');
  await expect(next.getByText('この集計期間の復習候補は1件です。')).toBeVisible();
  await review.focus();
  await expect(review).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/ja\/study\/saa-c03\/\?mode=review$/u);
  await expect(page.locator('.review-list li')).toHaveCount(2);
});
test('a saved lesson resumes at the next step, and unreadable records offer a retry', async ({
  page,
}) => {
  await page.goto('/ja/dashboard/');
  await allowDashboardGuestStorage(page);
  await page.goto('/ja/study/fundamentals/cloud-concepts/');
  await expect(page).toHaveURL(/\/slides\/[1-9][0-9]*\//u);
  const firstSlide = page.url();
  await page.locator('.lesson-slide-actions > button.primary').click();
  await expect(page).not.toHaveURL(firstSlide);
  const nextStep = new URL(page.url()).pathname;
  expect(nextStep).toMatch(/\/slides\/[1-9][0-9]*\/$/u);
  await page.goto('/ja/dashboard/');
  const next = page.getByRole('region', { name: t.dashboardRecommendationTitle });
  const resume = next.getByRole('link', { name: t.dashboardRecommendationResume });
  await expect(resume).toBeVisible();
  await resume.click();
  await expect.poll(() => new URL(page.url()).pathname).toBe(nextStep);
  await page.evaluate(() => localStorage.setItem('saa-study.attempts.v1', '{'));
  await page.goto('/ja/dashboard/');
  await expect(next.getByRole('button', { name: t.progressRetry })).toBeVisible();
  await expect(next.getByRole('link', { name: t.learnFundamentals })).toHaveAttribute(
    'href',
    '/ja/study/fundamentals/',
  );
});
test('this week and the next action stay scoped to the active account', async ({ page }) => {
  const [first, second] = await createSessions();
  await page.goto('/ja/dashboard/');
  await allowDashboardGuestStorage(page);
  await seedGuestDashboardAttempts(page);
  await page.reload();
  const next = page.getByRole('region', { name: t.dashboardRecommendationTitle });
  const overview = page.getByRole('region', { name: t.dashboardOverviewTitle });
  await expect(next.getByRole('link', { name: t.review, exact: true })).toBeVisible();
  await setRealSession(page, first);
  await acceptTermsIfNeeded(page);
  await expect.poll(() => activeUserId(page)).toBe(first.userId);
  await expect(next.getByRole('link', { name: t.dashboardRecommendationStart })).toBeVisible();
  await expect(overview.getByText(t.dashboardOverviewEmpty)).toBeVisible();
  const necessary = page.getByRole('button', { name: t.cookieNecessary, exact: true });
  if (await necessary.isVisible()) await necessary.click();
  const week = page.getByRole('region', { name: t.dashboardRecommendationWeek });
  await expect(week.getByText(t.dashboardRecommendationNoWeek)).toBeVisible();
  const manage = week.getByRole('button', { name: t.dashboardRecommendationManagePlans });
  await manage.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: t.dashboardRecommendationDetails })).toBeFocused();
  const panel = page.locator('.dashboard-widget-kind-milestones .milestones-panel');
  await expect(panel).toHaveAttribute('aria-busy', 'false');
  const timezone = await page.evaluate(() => Intl.DateTimeFormat().resolvedOptions().timeZone);
  const plannedOn = dateInTimezone(new Date().toISOString(), timezone);
  await addMilestone(panel, 'ja', {
    kind: 'study',
    certificationId: 'saa-c03',
    title: '今週は VPC の経路を確認する',
    plannedOn,
  });
  await expect(week).toContainText('今週は VPC の経路を確認する');
  await saveMemberDashboardAttempts(page);
  await expect(next.getByRole('link', { name: t.review, exact: true })).toBeVisible();
  await setRealSession(page, second);
  await acceptTermsIfNeeded(page);
  await expect.poll(() => activeUserId(page)).toBe(second.userId);
  await expect(week.getByText(t.dashboardRecommendationNoWeek)).toBeVisible();
  await expect(next.getByRole('link', { name: t.dashboardRecommendationStart })).toBeVisible();
  await expect(overview.getByText(t.dashboardOverviewEmpty)).toBeVisible();
  await expect(week).not.toContainText('今週は VPC の経路を確認する');
  await setRealSession(page, first);
  await acceptTermsIfNeeded(page);
  await expect.poll(() => activeUserId(page)).toBe(first.userId);
  await expect(next.getByRole('link', { name: t.review, exact: true })).toBeVisible();
  await page.reload();
  await expect(week).toContainText('今週は VPC の経路を確認する');
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});
