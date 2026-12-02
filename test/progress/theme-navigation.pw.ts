import { expect, test } from '@playwright/test';
import { createSessions } from './sessions';
import { expectSaved, expectTheme, openSitePreferences } from './site-preferences.helpers';

declare global {
  interface Window {
    themeChanges: string[];
    themeAtBootstrap?: string | null;
  }
}

for (const theme of ['light', 'dark'] as const) {
  test(`saved member ${theme} is applied before the app loads on the next page`, async ({ browser }) => {
    const [session] = await createSessions();
    const context = await browser.newContext({ colorScheme: theme === 'light' ? 'dark' : 'light' });
    try {
      const page = await context.newPage();
      await openSitePreferences(page, session);
      await page.locator('#account-theme').selectOption(theme);
      await expectSaved(page);
      await expectTheme(page, theme);
      await page.addInitScript(() => {
        window.themeChanges = [];
        document.addEventListener(
          'load',
          (event) => {
            if (
              event.target instanceof HTMLScriptElement &&
              new URL(event.target.src).pathname === '/theme.js'
            ) {
              window.themeAtBootstrap = document.documentElement.dataset.theme ?? null;
            }
          },
          true,
        );
        new MutationObserver((records) => {
          for (const { oldValue } of records) {
            if (oldValue !== null) window.themeChanges.push(oldValue);
          }
          const applied = document.documentElement.dataset.theme;
          if (applied) window.themeChanges.push(applied);
        }).observe(document, {
          subtree: true,
          attributes: true,
          attributeOldValue: true,
          attributeFilter: ['data-theme'],
        });
      });

      for (const path of ['/ja/study/', '/ja/account/settings/']) {
        await page.goto(path);
        await expectTheme(page, theme);
        if (path.includes('settings')) await expect(page.locator('#account-theme')).toBeEnabled();
        else await expect(page.locator('.site-controls button')).toBeEnabled();
        const rendered = await page.evaluate(() => ({
          initial: window.themeAtBootstrap,
          changes: [...new Set(window.themeChanges)],
        }));
        expect(rendered).toEqual({ initial: theme, changes: [theme] });
      }
    } finally {
      await context.close();
    }
  });
}
