import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { messages } from '../../src/messages';
import { parseQuestions, questionKey } from '../../src/questions';
import { acceptTerms } from './helpers';

const bank = parseQuestions(
  JSON.parse(readFileSync('public/courses/ans-c01/full-mock-2026-11.json', 'utf8')),
);

const archived = parseQuestions(
  JSON.parse(readFileSync('public/courses/ans-c01/questions.json', 'utf8')),
);

const prior = parseQuestions(
  JSON.parse(readFileSync('public/courses/ans-c01/archive-2026-12-26-depth.json', 'utf8')),
);

for (const [id, revision] of [
  ['ans-c01-practice-01', 3],
  ['ans-c01-practice-04', 3],
  ['ans-c01-practice-04', 4],
  ['ans-c01-practice-05', 3],
  ['ans-c01-practice-06', 3],
  ['ans-c01-practice-06', 1],
] as const) {
  test(`ANS-C01 mock exam omits study diagrams for ${id} revision ${revision}`, async ({ page }) => {
    const question = [...bank, ...prior, ...archived].find(
      (item) => item.id === id && item.revision === revision,
    );
    if (!question) throw new Error(`Missing ANS-C01 question: ${id}`);
    await page.goto('/ja/study/ans-c01/');
    await page.getByRole('button', { name: messages.ja.cookieNecessary, exact: true }).click();
    await acceptTerms(page);
    await page.goto('/ja/study/ans-c01/?mode=exam');
    await page.getByLabel('ゲストの学習記録をこの端末に保存する', { exact: true }).check();
    await page.evaluate(
      ({ key, selected }) => {
        localStorage.setItem(
          'katana.certification-exam.v1.ans-c01',
          JSON.stringify({
            id: crypto.randomUUID(),
            deadline: Date.now() + 3_600_000,
            order: [key],
            position: 0,
            responses: { [key]: { selected, flagged: false, durationMs: 1200 } },
          }),
        );
      },
      { key: questionKey(question), selected: question.correct },
    );
    await page.reload();
    await page.getByRole('button', { name: '模擬試験', exact: true }).click();
    await expect(page.locator('.prompt')).toHaveText(question.prompt);
    await expect(page.locator('.question-figure')).toHaveCount(0);
    await page.getByRole('button', { name: '試験を提出する' }).click();
    await page.getByRole('dialog').getByRole('button', { name: '提出する', exact: true }).click();
    await expect(page.locator('.exam-score')).toHaveText('1問中 1問正解');
    await page.getByLabel(messages.ja.includeCorrect).check();
    const review = page.locator('.exam-solutions > details');
    await review.locator('summary').first().click();
    await expect(review.locator('.question-figure')).toHaveCount(0);
  });
}

test('ANS-C01 practice displays every infrastructure diagram only after answer review', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/ja/study/ans-c01/');
  await page.getByRole('button', { name: messages.ja.cookieNecessary, exact: true }).click();
  await acceptTerms(page);
  await page.goto('/ja/study/ans-c01/?mode=study');
  await page.getByRole('combobox', { name: messages.ja.selection, exact: true }).selectOption('0');
  await page.getByRole('button', { name: messages.ja.startStudy, exact: true }).click();
  const figure = page.locator('.question-figure');
  const diagramFiles = new Map([
    ['ans-c01-practice-01', 'route53-resolver-hybrid.svg'],
    ['ans-c01-practice-04', 'transit-gateway-appliance-mode.svg'],
    ['ans-c01-practice-05', 'privatelink-overlapping-cidr.svg'],
    ['ans-c01-practice-06', 's3-interface-endpoint-vpn.svg'],
  ]);
  const reached = new Set<string>();
  const prompt = page.locator('.prompt');
  for (let index = 0; index < bank.length; index += 1) {
    await expect(prompt).toBeVisible();
    const text = await prompt.textContent();
    const question = bank.find((item) => item.prompt === text);
    if (!question) throw new Error('Displayed practice question is missing from the bank.');
    await expect(figure).toHaveCount(0);
    for (const [position, id] of question.correct.entries()) {
      if (question.format)
        await page.locator('.structured-answer-fields select').nth(position).selectOption(id);
      else await page.locator(`input[name=answer][value="${id}"]`).check();
    }
    await page.getByRole('button', { name: messages.ja.grade, exact: true }).click();
    const file = diagramFiles.get(question.id);
    if (file) {
      const image = figure.locator('img');
      await expect(image).toBeVisible();
      await expect(image).toHaveAttribute('src', new RegExp(`${file.slice(0, -4)}-ja\\.svg$`));
      const caption = figure.locator('figcaption');
      await expect(caption).toBeVisible();
      await expect(image).toHaveAttribute('alt', /[\p{Script=Han}\p{Script=Katakana}]/u);
      await expect
        .poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth))
        .toBeGreaterThan(0);
      const bounds = await image.boundingBox();
      if (!bounds) throw new Error(`Missing rendered diagram bounds: ${question.id}`);
      expect(bounds.width).toBeLessThanOrEqual(390);
      reached.add(question.id);
      if (reached.size === diagramFiles.size) break;
    } else {
      await expect(figure).toHaveCount(0);
    }
    await page.getByRole('button', { name: messages.ja.next, exact: true }).click();
    await expect(prompt).not.toHaveText(question.prompt);
  }
  expect([...reached].sort()).toEqual([...diagramFiles.keys()].sort());
});
