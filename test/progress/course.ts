import { expect, type Page } from '@playwright/test';
import type { RealSession } from './sessions';
import { setRealSession } from './sessions';

export async function openMemberCourse(page: Page, session: RealSession) {
  await page.goto('/ja/study/saa-c03/');
  await setRealSession(page, session);
  const study = new URL(page.url());
  study.searchParams.set('mode', 'study');
  await page.goto(study.toString());
  await acceptTermsIfNeeded(page);
  await expect(page.getByRole('heading', { name: '資格別の問題と模試' })).toBeVisible();
}

export async function acceptTermsIfNeeded(page: Page) {
  const terms = page.locator('main section[aria-labelledby="terms-required"]');
  const agree = terms.getByRole('button').first();
  const url = new URL(page.url());
  const interactiveRoute =
    url.searchParams.has('mode') ||
    url.pathname.includes('/slides') ||
    /\/(dashboard|study\/questions|study\/exams|assessment)(\/|$)/.test(url.pathname);
  const acceptedContent = page.locator(
    interactiveRoute
      ? 'main:is(.account-page,.applied-case,.dashboard-page,.fundamentals-page,.learning-plan,.lesson-slide-stage,.progress-status), main:has(.metrics, button), .course-nav, .question-set-picker'
      : 'main:is(.account-page,.applied-case,.dashboard-page,.fundamentals-page,.learning-plan,.lesson-slide-stage,.progress-status,.qualification-lesson,.study-directory), main:has(.entry-action,.metrics,.study-paths), .course-nav, .question-set-picker',
  );
  await expect
    .poll(
      async () => {
        if ((await terms.count()) > 0) return 'required';
        if ((await acceptedContent.count()) > 0) return 'accepted';
        if ((await page.locator('main[aria-busy="true"]').count()) > 0) return 'checking';
        if ((await page.locator('main.landing, main.glossary-page').count()) > 0) return 'accepted';
        return 'loading';
      },
      { timeout: 5_000 },
    )
    .toMatch(/^(required|accepted)$/);
  if (await agree.isVisible().catch(() => false)) {
    await agree.click();
    await expect(terms).toBeHidden();
  }
}

export async function startStudy(page: Page) {
  await page.getByRole('button', { name: '学習を始める' }).click();
  await expect(page.locator('input[name="answer"]').first()).toBeVisible();
}

export async function answerCurrentQuestion(page: Page) {
  const grade = page.getByRole('button', { name: '採点する' });
  const choices = page.locator('input[name="answer"]');
  for (let index = 0; index < (await choices.count()); index++) {
    if (await grade.isEnabled()) break;
    await choices.nth(index).check();
  }
  await expect(grade).toBeEnabled();
  await grade.click();
  await expect(
    page.locator('section[aria-labelledby="question-title"]').getByRole('status'),
  ).toBeVisible();
}

export async function openExam(page: Page) {
  const exam = new URL(page.url());
  exam.searchParams.set('mode', 'exam');
  await page.goto(exam.toString());
  await acceptTermsIfNeeded(page);
  await page.getByRole('button', { name: '模擬試験', exact: true }).click();
  await expect(page.getByRole('heading', { name: '模擬試験の出題設定' })).toBeVisible();
}
