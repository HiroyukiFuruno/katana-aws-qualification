import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import { acceptTermsIfNeeded } from './course';
import { createSessions, setRealSession } from './sessions';

const course = '/ja/study/saa-c03/learn/';
const checkpoint = `${course}secure-architecture/slides/?step=check%2Fsaa-secure-1`;
const guestKey = 'katana.qualification-progress.v1.saa-c03.secure-architecture';

test('guest qualification progress can be exported and safely imported into an account', async ({
  page,
}) => {
  const [member] = await createSessions();
  await page.goto('/ja/privacy/');
  await page.getByLabel('ゲストの学習記録をこの端末に保存する').check();
  await page.goto(checkpoint);
  await acceptTermsIfNeeded(page);
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  await page.locator('input[value="b"]').check();
  await page.getByRole('button', { name: '回答を確認' }).click();
  await expect(page.getByRole('main').getByRole('status')).toHaveText('正解');
  await page.goto(course);
  const downloadEvent = page.waitForEvent('download');
  await page.getByRole('button', { name: 'JSONLをダウンロード' }).click();
  const guestDownload = await downloadEvent;
  const guestPath = await guestDownload.path();
  if (!guestPath) throw new Error('Qualification progress download is unavailable.');
  const guestText = await readFile(guestPath, 'utf8');
  const rows = guestText
    .trim()
    .split('\n')
    .map((line) => JSON.parse(line));
  expect(rows).toHaveLength(1);
  expect(rows[0]).toMatchObject({
    schema: 'kaq.qualification-progress',
    courseId: 'saa-c03',
    unitId: 'secure-architecture',
  });
  expect(guestText).not.toContain(member.userId);
  await setRealSession(page, member);
  await page.goto(course);
  const cookieSettings = page.getByRole('button', { name: '必要なもののみ' });
  if (await cookieSettings.isVisible().catch(() => false)) await cookieSettings.click();
  await acceptTermsIfNeeded(page);
  const entry = page.getByRole('region', {
    name: /端末の記録を引き継ぐ.*セキュアなアーキテクチャを設計する/,
  });
  await entry.getByRole('button', { name: '自分の記録を取り込む' }).click();
  await expect(entry.getByText('端末の記録をアカウントに取り込みました。')).toBeVisible();
  await expect.poll(() => page.evaluate((key) => localStorage.getItem(key), guestKey)).toBeNull();
  await page.goto(checkpoint);
  await expect(page.getByRole('main').getByRole('status')).toHaveText('正解');
  await page.goto(course);
  const memberDownloadEvent = page.waitForEvent('download');
  await page.getByRole('button', { name: 'JSONLをダウンロード' }).click();
  const memberPath = await (await memberDownloadEvent).path();
  if (!memberPath) throw new Error('Member qualification progress download is unavailable.');
  const memberText = await readFile(memberPath, 'utf8');
  expect(JSON.parse(memberText.trim())).toMatchObject({
    schema: 'kaq.qualification-progress',
    unitId: 'secure-architecture',
  });
  expect(memberText).not.toContain(member.userId);
});

test('import never overwrites existing member progress or deletes the guest record', async ({
  browser,
}) => {
  const [member] = await createSessions();
  const memberContext = await browser.newContext();
  const guestContext = await browser.newContext();
  try {
    const memberPage = await memberContext.newPage();
    await memberPage.goto('/ja/');
    await memberPage.getByRole('button', { name: '必要なもののみ' }).click();
    await setRealSession(memberPage, member);
    await memberPage.goto(checkpoint);
    await acceptTermsIfNeeded(memberPage);
    await memberPage.locator('input[value="b"]').check();
    await memberPage.getByRole('button', { name: '回答を確認' }).click();
    await expect(memberPage.getByRole('main').getByRole('status')).toHaveText('正解');

    const guestPage = await guestContext.newPage();
    await guestPage.goto('/ja/privacy/');
    await guestPage.getByLabel('ゲストの学習記録をこの端末に保存する').check();
    await guestPage.goto(checkpoint);
    await acceptTermsIfNeeded(guestPage);
    await guestPage.getByRole('button', { name: '必要なもののみ' }).click();
    await guestPage.locator('input[value="a"]').check();
    await guestPage.getByRole('button', { name: '回答を確認' }).click();
    await expect(guestPage.getByRole('main').getByRole('status')).toHaveText('不正解');
    const raw = await guestPage.evaluate((key) => localStorage.getItem(key), guestKey);
    await setRealSession(guestPage, member);
    await guestPage.goto(course);
    const entry = guestPage.getByRole('region', {
      name: /端末の記録を引き継ぐ.*セキュアなアーキテクチャを設計する/,
    });
    await entry.getByRole('button', { name: '自分の記録を取り込む' }).click();
    await expect(
      entry.getByText(
        'この単元の記録はアカウントにもあるため、取り込みませんでした。端末の記録は残っています。',
      ),
    ).toBeVisible();
    expect(await guestPage.evaluate((key) => localStorage.getItem(key), guestKey)).toBe(raw);
    await guestPage.goto(checkpoint);
    await expect(guestPage.getByRole('main').getByRole('status')).toHaveText('正解');
  } finally {
    await Promise.all([memberContext.close(), guestContext.close()]);
  }
});
