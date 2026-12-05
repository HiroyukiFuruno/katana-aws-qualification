import { readFile } from 'node:fs/promises';
import { expect, type Locator, type Page, test } from '@playwright/test';
import { messages } from '../../src/messages';
import { acceptTermsIfNeeded } from './course';
import { createSessions, setRealSession } from './sessions';

const t = messages.ja;
const planPath = '/ja/dashboard/plan/';

async function downloadCalendar(page: Page, action: Locator) {
  const [download] = await Promise.all([page.waitForEvent('download'), action.click()]);
  expect(download.suggestedFilename()).toBe('kaq-clf-c02.ics');
  const path = await download.path();
  return (await readFile(path, 'utf8')).replace(/\r\n[ \t]/gu, '');
}

test('a saved plan exports only the selected activities, in the selected timing and locale', async ({
  browser,
}) => {
  const [member] = await createSessions();
  const context = await browser.newContext({
    timezoneId: 'Asia/Tokyo',
    locale: 'ja-JP',
    viewport: { width: 320, height: 744 },
    acceptDownloads: true,
  });
  try {
    const page = await context.newPage();
    await page.goto(planPath);
    await page.getByRole('button', { name: t.cookieNecessary, exact: true }).click();
    await setRealSession(page, member);
    await page.reload();
    await acceptTermsIfNeeded(page);
    await page.getByRole('combobox', { name: t.learningPlanCertification }).selectOption('clf-c02');
    await page.getByLabel(t.learningPlanStart).fill('2027-01-04');
    await page.getByRole('button', { name: t.learningPlanCreate, exact: true }).click();
    const end = page.locator('.learning-plan-result');
    const open = end.getByText(t.learningPlanCalendarExport, { exact: true });
    await expect(open).toHaveCount(0);
    await end.getByRole('button', { name: t.learningPlanSave, exact: true }).click();
    await expect(end.getByText(t.learningPlanSaved, { exact: true })).toBeVisible();
    await open.focus();
    await page.keyboard.press('Enter');

    const form = end.locator('.plan-calendar form');
    const action = form.getByRole('button', { name: t.learningPlanCalendarDownload, exact: true });
    await expect(action).toBeDisabled();
    const checks = form.getByRole('checkbox');
    expect(await checks.count()).toBeGreaterThan(2);
    await form.getByRole('button', { name: t.learningPlanCalendarSelectAll, exact: true }).click();
    await expect(checks.last()).toBeChecked();
    await form.getByRole('button', { name: t.learningPlanCalendarClear, exact: true }).click();
    await expect(action).toBeDisabled();
    await checks.nth(0).check();
    await checks.nth(1).check();

    const allDay = await downloadCalendar(page, action);
    expect(allDay.match(/^BEGIN:VEVENT$/gmu)).toHaveLength(2);
    expect(allDay).toContain('DTSTART;VALUE=DATE:20270104');
    expect(allDay).toContain('DTEND;VALUE=DATE:20270105');
    expect(allDay).toContain('SUMMARY;LANGUAGE=ja:');
    expect(allDay).not.toContain(member.userId);

    await form.getByRole('radio', { name: t.learningPlanCalendarTimed }).check();
    await expect(form.getByLabel(t.learningPlanCalendarTimeZone)).toHaveValue('Asia/Tokyo');
    await form.getByLabel(t.learningPlanCalendarTime).fill('19:00');
    const timed = await downloadCalendar(page, action);
    expect(timed.match(/^UID:.*$/gmu)).toEqual(allDay.match(/^UID:.*$/gmu));
    expect(timed).toContain('DTSTART:20270104T100000Z');
    expect(timed).not.toContain(';VALUE=DATE:');

    await expect(form.getByText(t.learningPlanCalendarImportHint, { exact: true })).toBeVisible();
    await expect(form.getByRole('link', { name: t.learningPlanCalendarGoogle })).toHaveAttribute(
      'href',
      /hl=ja$/u,
    );
    await expect(form.getByRole('link', { name: t.learningPlanCalendarOutlook })).toHaveAttribute(
      'href',
      /support\.microsoft\.com\/ja-jp/u,
    );
    await expect(form.getByRole('link', { name: t.learningPlanCalendarApple })).toHaveAttribute(
      'href',
      /support\.apple\.com\/ja-jp/u,
    );
    await expect(form.getByText(t.learningPlanCalendarImportGoogle, { exact: true })).toBeVisible();
    await expect(form.getByText(t.learningPlanCalendarImportOutlook, { exact: true })).toBeVisible();
    await expect(form.getByText(t.learningPlanCalendarImportApple, { exact: true })).toBeVisible();
    for (const scheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme: scheme });
      await expect(page.locator('html')).toHaveAttribute('data-theme', scheme);
      const radio = await form.getByRole('radio', { name: t.learningPlanCalendarTimed }).boundingBox();
      expect(radio?.width).toBeLessThan(24);
      expect(radio?.height).toBeLessThan(24);
      const bounds = await action.boundingBox();
      expect(bounds?.height).toBeGreaterThanOrEqual(44);
      expect(bounds?.width).toBeGreaterThan(220);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    }
    for (const locale of ['de', 'zh-TW'] as const) {
      const copy = messages[locale];
      await page.goto(`/${locale}/dashboard/plan/`);
      const list = page.getByRole('region', { name: copy.learningPlanSavedList });
      await list.getByRole('button').click();
      const exportPanel = page.locator('.plan-calendar');
      await exportPanel.getByText(copy.learningPlanCalendarExport, { exact: true }).click();
      await exportPanel.getByRole('checkbox').first().check();
      const download = exportPanel.getByRole('button', { name: copy.learningPlanCalendarDownload });
      await expect(download).toBeEnabled();
      const bounds = await download.boundingBox();
      expect(bounds?.height).toBeGreaterThanOrEqual(44);
      expect(bounds?.width).toBeGreaterThan(220);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    }
  } finally {
    await context.close();
  }
});
