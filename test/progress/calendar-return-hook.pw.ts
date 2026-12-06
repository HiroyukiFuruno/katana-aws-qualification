import { expect, test } from '@playwright/test';

test('実hookはbusy中のpendingを保持し解除後に一度だけ復帰する', async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem(
      'kaq.calendar.authorization.return.v1',
      JSON.stringify({
        accountId: 'member-1',
        certificationId: 'clf-c02',
        revision: 7,
        selected: ['lesson-1'],
        mode: { kind: 'timed', time: '09:30', timeZone: 'Asia/Tokyo' },
        locale: 'ja',
        provider: 'google',
        savedAt: Date.now(),
      }),
    );
  });
  await page.goto('/');
  await page.setContent('<div id="root"></div>');
  await page.evaluate(() => {
    const script = document.createElement('script');
    script.type = 'module';
    script.src = '/test/progress/calendar-return-hook-harness.tsx';
    document.body.append(script);
  });
  await expect(page.getByTestId('calls')).toHaveText('0');
  expect(
    await page.evaluate(() => sessionStorage.getItem('kaq.calendar.authorization.return.v1')),
  ).toBeTruthy();
  await page.evaluate(() => {
    sessionStorage.setItem('kaq.calendar.authorization.callback.v1', String(Date.now()));
    window.dispatchEvent(new Event('kaq.calendar.authorization.callback'));
  });
  await page.getByRole('button', { name: 'release' }).click();
  await expect(page.getByTestId('calls')).toHaveText('1');
  expect(
    await page.evaluate(() => sessionStorage.getItem('kaq.calendar.authorization.return.v1')),
  ).toBeTruthy();
});

test('復帰準備が失敗してbusyが解除されても無限再試行しない', async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem(
      'kaq.calendar.authorization.return.v1',
      JSON.stringify({
        accountId: 'member-1',
        certificationId: 'clf-c02',
        revision: 7,
        selected: ['lesson-1'],
        mode: { kind: 'timed', time: '09:30', timeZone: 'Asia/Tokyo' },
        locale: 'ja',
        provider: 'google',
        savedAt: Date.now(),
      }),
    );
    sessionStorage.setItem('kaq.calendar.authorization.callback.v1', String(Date.now()));
  });
  await page.goto('/?failure=1');
  await page.setContent('<div id="root"></div>');
  await page.evaluate(() => {
    const script = document.createElement('script');
    script.type = 'module';
    script.src = '/test/progress/calendar-return-hook-harness.tsx';
    document.body.append(script);
  });
  await expect(page.getByTestId('calls')).toHaveText('0');
  await page.getByRole('button', { name: 'release' }).click();
  await expect(page.getByTestId('calls')).toHaveText('1');
  await expect.poll(() => page.getByTestId('calls').textContent()).toBe('1');
});
