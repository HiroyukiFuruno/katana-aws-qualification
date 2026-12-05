import { expect, type Page, test } from '@playwright/test';
import { type Locale, localePath } from '../../src/locales';
import { messages } from '../../src/messages';
import { acceptTermsIfNeeded } from './course';

test.use({ viewport: { width: 320, height: 800 } });

async function openGuide(page: Page, locale: Locale, certification: string) {
  const t = messages[locale];
  await page.goto(localePath(locale, 'dashboard/plan'));
  const cookies = page.getByRole('button', { name: t.cookieNecessary, exact: true });
  await cookies.click();
  await acceptTermsIfNeeded(page);
  await page
    .getByRole('combobox', { name: t.learningPlanCertification, exact: true })
    .selectOption(certification);
  await page.getByRole('button', { name: t.learningPlanCreate, exact: true }).click();
  const sources = page.getByText(t.learningPlanSources, { exact: true });
  await sources.click();
  return page.locator('.plan-evidence-domain-list');
}

test('opens a German domain on demand, with German material and the Japanese AWS evidence', async ({
  page,
}) => {
  const requests: string[] = [];
  page.on('request', (request) => {
    if (request.url().includes('/applied/serviceLessons/content/')) requests.push(request.url());
  });
  const outline = await openGuide(page, 'de', 'soa-c03');
  await expect(outline.locator('summary')).toHaveCount(5);
  expect(requests).toEqual([]);
  await outline.locator('summary').nth(4).focus();
  await page.keyboard.press('Enter');
  const verified = outline.locator('[data-evidence="verified"]');
  await expect(
    verified.getByText(messages.de.learningPlanEvidenceVerified, { exact: true }),
  ).toBeVisible();
  await expect(verified.locator('a[href*="vpc-private-egress/slides"]').first()).toHaveAttribute(
    'href',
    '/de/study/applied/services/vpc-private-egress/slides/',
  );
  await expect(verified.locator('a[hreflang="ja"]').first()).toHaveAttribute(
    'href',
    /https:\/\/docs\.aws\.amazon\.com\/ja_jp\/aws-certification\/latest\//u,
  );
  expect(requests.length).toBeGreaterThan(0);
  expect(requests.every((url) => url.includes('/de.json'))).toBe(true);
  await page.getByRole('combobox', { name: 'Sprache', exact: true }).selectOption('ja');
  await expect(page).toHaveURL(/\/ja\/dashboard\/plan\/$/u);
  await expect(
    verified.getByText(messages.ja.learningPlanEvidenceVerified, { exact: true }),
  ).toBeVisible();
  await expect(verified.locator('a[href*="vpc-private-egress/slides"]').first()).toHaveAttribute(
    'href',
    '/ja/study/applied/services/vpc-private-egress/slides/',
  );
  await expect(verified.locator('a[href^="/de/"]')).toHaveCount(0);
  expect(requests.some((url) => url.includes('/ja.json'))).toBe(true);
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test('published fundamentals qualification slides are shown as candidates where skill coverage is unverified', async ({
  page,
}) => {
  const outline = await openGuide(page, 'ja', 'clf-c02');
  await expect(outline.locator('summary')).toHaveCount(4);
  await outline.locator('summary').first().click();
  await expect(
    outline.getByText(messages.ja.learningPlanEvidenceCandidate, { exact: true }),
  ).toBeVisible();
  await expect(outline.locator('a[href*="/cloud-concepts/slides/"]')).toHaveAttribute(
    'href',
    '/ja/study/clf-c02/learn/cloud-concepts/slides/',
  );
  await expect(outline.locator('[data-evidence="verified"]')).toHaveCount(0);
});
