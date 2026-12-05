import { expect, test } from '@playwright/test';
import { studyCourses } from '../../src/certifications';
import { localePath, locales } from '../../src/locales';
import de from '../../src/locales/de.json' with { type: 'json' };
import en from '../../src/locales/en.json' with { type: 'json' };
import es from '../../src/locales/es.json' with { type: 'json' };
import fr from '../../src/locales/fr.json' with { type: 'json' };
import it from '../../src/locales/it.json' with { type: 'json' };
import ja from '../../src/locales/ja.json' with { type: 'json' };
import ko from '../../src/locales/ko.json' with { type: 'json' };
import pt from '../../src/locales/pt.json' with { type: 'json' };
import zhCN from '../../src/locales/zh-CN.json' with { type: 'json' };
import zhTW from '../../src/locales/zh-TW.json' with { type: 'json' };

const messages = { de, en, es, fr, it, ja, ko, pt, 'zh-CN': zhCN, 'zh-TW': zhTW } as const;
const examPath = 'study/saa-c03/?mode=exam';

test('every locale exposes terms and blocks a direct learning URL before consent', async ({ page }) => {
  for (const locale of locales) {
    const copy = messages[locale];
    await page.goto(localePath(locale, 'terms'));
    await page.evaluate(() => localStorage.clear());
    await page.goto(localePath(locale, 'terms'));
    await expect(page.getByRole('heading', { level: 1, name: copy.termsOfUse })).toBeVisible();
    await expect(page.locator('article h2')).toHaveCount(6);
    await expect(page.getByText('古野 裕之', { exact: false })).toBeVisible();
    await expect(page.getByText('hfuruno0114@gmail.com', { exact: false })).toBeVisible();

    for (const pageName of ['', 'study/applied']) {
      await page.goto(localePath(locale, pageName));
      await expect(page.getByRole('button', { name: copy.termsAgree })).toHaveCount(0);
    }
    await page.goto(localePath(locale, 'study/saa-c03'));
    await expect(page.getByRole('button', { name: copy.termsAgree })).toHaveCount(0);
    if (locale === 'ja') {
      await page.getByRole('link', { name: '教材を開く' }).click();
      await expect(page.getByRole('button', { name: copy.termsAgree })).toBeVisible();
    }
    for (const pageName of ['study/questions', 'study/exams', 'assessment']) {
      await page.goto(localePath(locale, pageName));
      await expect(page.getByRole('button', { name: copy.termsAgree })).toBeVisible();
    }
    await page.goto(localePath(locale, 'dashboard'));
    await expect(page.getByRole('button', { name: copy.termsAgree })).toBeVisible();
    for (const pageName of ['login', 'auth/callback']) {
      await page.goto(localePath(locale, pageName));
      await expect(page.getByRole('button', { name: copy.termsAgree })).toHaveCount(0);
    }

    await page.goto(localePath(locale, examPath));
    const agree = page.getByRole('button', { name: copy.termsAgree });
    await expect(agree).toBeVisible();
    await page.getByRole('link', { name: copy.termsDecline }).click();
    await expect(page).toHaveURL(new RegExp(`${localePath(locale, 'study')}$`));
  }
});

test('unknown and empty course modes remain behind the terms gate', async ({ page }) => {
  for (const mode of ['', 'invalid', 'EXAM', 'exam&mode=review']) {
    await page.goto(`/ja/study/saa-c03/?mode=${mode}`);
    await expect(page.getByRole('button', { name: '規約に同意して開始' })).toBeVisible();
  }
});

test('all fourteen certification overviews lead to the gated study entry', async ({ page }) => {
  for (const { id } of studyCourses) {
    await page.goto(`/ja/study/${id}/`);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.getByRole('link', { name: '教材を開く' }).click();
    await expect(page).toHaveURL(new RegExp(`/ja/study/${id}/learn/\\?mode=study$`));
    await expect(page.getByRole('button', { name: '規約に同意して開始' })).toBeVisible();
  }
});

test('MLA-C02 overview uses the current locale focus', async ({ page }) => {
  for (const locale of locales) {
    await page.goto(localePath(locale, 'study/mla-c02'));
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('main article p').first()).not.toHaveText('');
    if (locale !== 'ja') {
      await expect(page.getByText('モデルの構築・デプロイ・監視', { exact: true })).toHaveCount(0);
    }
  }
});

test('every locale keeps the requested direct URL after consent', async ({ page }) => {
  for (const locale of locales) {
    const copy = messages[locale];
    await page.goto(localePath(locale, 'terms'));
    await page.evaluate(() => localStorage.clear());
    await page.goto(localePath(locale, examPath));
    await page.getByRole('button', { name: copy.termsAgree }).click();
    await expect(page).toHaveURL(
      new RegExp(`${localePath(locale, examPath).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`),
    );
  }
});
