import { expect, test } from '@playwright/test';
import copy from '../../src/applied/serviceLessons/copy.json' with { type: 'json' };
import { localePath } from '../../src/locales';
import { messages } from '../../src/messages';
import { acceptTermsIfNeeded } from './course';

const article = 'study/applied/services/ecs-task-revision-diagnosis';

test.use({ viewport: { width: 320, height: 844 }, colorScheme: 'dark' });

for (const { locale, falseReason } of [
  {
    locale: 'de',
    falseReason: 'Mit jedem zusätzlichen Task erhöht sich automatisch auch das RDS-Verbindungslimit.',
  },
  {
    locale: 'fr',
    falseReason: 'Chaque tâche ajoutée augmente automatiquement la limite de connexions de RDS.',
  },
] as const) {
  test(`ECS ${locale} reassessment distinguishes scaling tasks from scaling the RDS limit`, async ({
    page,
  }) => {
    const localSlides = localePath(locale, `${article}/slides`);
    const step = 'scale-when-ecs-cpu-saturated';
    const labels = messages[locale];
    await page.goto(localSlides);
    await acceptTermsIfNeeded(page);
    await page.getByRole('button', { name: labels.cookieNecessary }).click();
    await page.getByRole('checkbox', { name: labels.progressStorageAllow }).check();
    await page.goto(`${localSlides}?${new URLSearchParams({ step: `check/${step}` })}`);
    await acceptTermsIfNeeded(page);
    const main = page.getByRole('main');
    const submit = main.getByRole('button', { name: labels.lessonCheckpointSubmit, exact: true });
    await main.locator(`input[name="${step}-action"][value="a1"]`).check();
    await main.locator(`input[name="${step}-reason"][value="r1"]`).check();
    await submit.click();
    await expect(main.getByRole('status')).toHaveText(labels.incorrect);
    await page.goto(`${localSlides}?${new URLSearchParams({ step: 'result' })}`);
    await acceptTermsIfNeeded(page);
    await main.getByRole('button', { name: copy[locale].reassess, exact: true }).click();
    await expect(main.getByText(/70.+100/u)).toBeVisible();
    await expect(main.getByRole('radio', { name: falseReason, exact: true })).toBeVisible();
    const retry = 'scale-with-confirmed-db-budget';
    await main.locator(`input[name="${retry}-action"][value="a1"]`).check();
    await main.locator(`input[name="${retry}-reason"][value="r3"]`).check();
    await submit.click();
    await expect(main.getByRole('status')).toHaveText(labels.correct);
  });
}
