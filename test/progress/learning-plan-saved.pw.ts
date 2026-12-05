import { expect, type Page, test } from '@playwright/test';
import { messages } from '../../src/messages';
import { acceptTermsIfNeeded } from './course';
import { addMilestone, milestoneRows, openMemberMilestones } from './milestones.helpers';
import { createSessions, type RealSession, setRealSession } from './sessions';

const t = messages.ja;
const planPath = '/ja/dashboard/plan/';
const materialPath = /^\/ja\/study\/clf-c02\/learn\/.+\/slides\/$/;

async function openPlan(page: Page, session: RealSession) {
  await page.goto(planPath);
  await setRealSession(page, session);
  await page.reload();
  await acceptTermsIfNeeded(page);
  const consent = page.getByRole('button', { name: t.cookieNecessary, exact: true });
  if (await consent.isVisible()) await consent.click();
  await expect(page.getByRole('heading', { name: t.learningPlanTitle, exact: true })).toBeVisible();
}

test('a saved plan survives another device, date edits and cancellation without changing manual schedules', async ({
  browser,
}) => {
  const [member, other] = await createSessions();
  const first = await browser.newContext({ timezoneId: 'UTC', viewport: { width: 390, height: 844 } });
  const second = await browser.newContext({ timezoneId: 'Pacific/Kiritimati' });
  try {
    const page = await first.newPage();
    await openPlan(page, member);
    const start = await page.getByLabel(t.learningPlanStart).inputValue();
    const panel = await openMemberMilestones(page, member);
    await addMilestone(panel, 'ja', { title: '手入力の復習', kind: 'study', plannedOn: start });
    const manual = await milestoneRows(member);

    await page.goto(planPath);
    await page
      .getByRole('combobox', { name: t.learningPlanCertification, exact: true })
      .selectOption('clf-c02');
    await page.getByRole('button', { name: t.learningPlanCreate, exact: true }).click();
    const result = page.locator('.learning-plan-result');
    const save = result.getByRole('button', { name: t.learningPlanSave, exact: true });
    await expect(save).toBeEnabled();
    const bounds = await save.boundingBox();
    expect(bounds?.height).toBeGreaterThanOrEqual(44);
    expect(bounds?.width).toBeGreaterThan(260);
    await save.click();
    await expect(result.getByText(t.learningPlanSaved, { exact: true })).toBeVisible();
    await expect(result.locator('a[href^="/ja/study/clf-c02/learn/"]').first()).toHaveAttribute(
      'href',
      materialPath,
    );

    await page.locator('.learning-plan-heading').getByRole('link', { name: t.accountDashboard }).click();
    await page.getByRole('tab', { name: t.dashboardSectionPlanning, exact: true }).click();
    const linked = page.locator('.dashboard-widget-kind-milestones .milestones-panel');
    const generated = linked
      .locator('.milestone-row')
      .filter({ hasText: t.learningPlanAgendaGenerated })
      .first();
    await expect(generated.getByRole('link', { name: t.learningPlanAgendaOpen })).toHaveAttribute(
      'href',
      materialPath,
    );
    await expect(generated.getByRole('button', { name: t.milestoneDelete, exact: true })).toHaveCount(0);
    await expect(linked.getByText('手入力の復習', { exact: true }).first()).toBeVisible();

    const otherDevice = await second.newPage();
    await openPlan(otherDevice, member);
    const savedPanel = otherDevice.getByRole('region', { name: t.learningPlanSavedList });
    await savedPanel.getByRole('button').click();
    const savedResult = otherDevice.locator('.learning-plan-result');
    await expect(savedResult.locator(`.plan-week time[datetime="${start}"]`)).toBeVisible();
    await savedResult.getByText(t.learningPlanChangeDate, { exact: true }).click();
    const activity = savedResult.getByRole('combobox', { name: t.learningPlanActivity, exact: true });
    await activity.selectOption({ index: 1 });
    await savedResult.getByLabel(t.learningPlanNewDate).fill('2099-12-31');
    await savedResult.getByRole('button', { name: t.learningPlanSaveDate, exact: true }).click();
    await expect(savedResult.locator('.plan-week time[datetime="2099-12-31"]')).toBeVisible();
    await savedResult.getByRole('button', { name: t.learningPlanCancelSaved, exact: true }).click();
    await expect(savedPanel.getByText(t.learningPlanCancelled, { exact: true })).toBeVisible();
    await savedResult.getByRole('button', { name: t.learningPlanResumeSaved, exact: true }).click();
    await expect(savedPanel.getByText(t.learningPlanCancelled, { exact: true })).toHaveCount(0);
    expect(await milestoneRows(member)).toEqual(manual);

    await setRealSession(otherDevice, other);
    await expect(savedPanel).toHaveCount(0);
    await expect(savedResult).toHaveCount(0);
  } finally {
    await first.close();
    await second.close();
  }
});

test('reloading after another device edits a plan lets the user act on the latest revision', async ({
  browser,
}) => {
  const [member] = await createSessions();
  const first = await browser.newContext({ timezoneId: 'UTC' });
  const second = await browser.newContext({ timezoneId: 'UTC' });
  try {
    const page = await first.newPage();
    await openPlan(page, member);
    await page
      .getByRole('combobox', { name: t.learningPlanCertification, exact: true })
      .selectOption('clf-c02');
    await page.getByRole('button', { name: t.learningPlanCreate, exact: true }).click();
    await page.getByRole('button', { name: t.learningPlanSave, exact: true }).click();
    await expect(page.getByText(t.learningPlanSaved, { exact: true })).toBeVisible();

    const peer = await second.newPage();
    await openPlan(peer, member);
    await peer.getByRole('region', { name: t.learningPlanSavedList }).getByRole('button').click();
    await peer.getByText(t.learningPlanChangeDate, { exact: true }).click();
    await peer
      .getByRole('combobox', { name: t.learningPlanActivity, exact: true })
      .selectOption({ index: 1 });
    await peer.getByLabel(t.learningPlanNewDate).fill('2099-12-31');
    await peer.getByRole('button', { name: t.learningPlanSaveDate, exact: true }).click();
    await expect(peer.locator('.plan-week time[datetime="2099-12-31"]')).toBeVisible();

    await page.getByRole('button', { name: t.learningPlanCancelSaved, exact: true }).click();
    await expect(page.getByRole('alert')).toContainText(t.learningPlanSaveConflict);
    await page.getByRole('button', { name: t.progressRetry, exact: true }).click();
    await expect(page.locator('.learning-plan-result')).toHaveCount(0);
    const latest = page.getByRole('region', { name: t.learningPlanSavedList });
    await latest.getByRole('button').click();
    await expect(page.locator('.plan-week time[datetime="2099-12-31"]')).toBeVisible();
    await page.getByRole('button', { name: t.learningPlanCancelSaved, exact: true }).click();
    await expect(latest.getByText(t.learningPlanCancelled, { exact: true })).toBeVisible();
  } finally {
    await first.close();
    await second.close();
  }
});
