import { expect, test } from '@playwright/test';
import { acceptTermsIfNeeded, startStudy } from './course';
import { allowGuestStorage } from './guest-exam.helpers';
import { createSessions, setRealSession } from './sessions';

test('member practice draft survives reload after same-tab guest-to-member transition', async ({
  page,
}) => {
  const [member] = await createSessions();
  await page.goto('/ja/study/saa-c03/');
  await allowGuestStorage(page);

  // 画面遷移せずログインし、コーディネーターのメモリ上の世代番号を進める。
  await setRealSession(page, member);
  await acceptTermsIfNeeded(page);
  await startStudy(page);
  const choice = page.locator('input[name="answer"]').first();
  const value = await choice.inputValue();
  await choice.check();
  await expect
    .poll(
      () =>
        page.evaluate(
          ({ userId }) =>
            Object.keys(localStorage).find(
              (key) =>
                key.startsWith(`katana.practice-draft.v1.member.${userId}.`) && key.endsWith('.study'),
            ),
          { userId: member.userId },
        ),
      { timeout: 5_000 },
    )
    .not.toBeUndefined();

  await page.reload();
  await expect(page.locator('input[name="answer"]').first()).toBeVisible();
  await expect(page.locator(`input[name="answer"][value="${value}"]`)).toBeChecked();
});
