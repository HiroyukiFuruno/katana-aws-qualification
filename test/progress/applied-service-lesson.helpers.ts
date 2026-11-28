import { expect, type Page } from '@playwright/test';
import lesson from '../../src/applied/serviceLessons/content/vpc-private-egress/ja.json' with {
  type: 'json',
};
import { messages } from '../../src/messages';

export { lesson };
export const directory = '/ja/study/applied/';
const article = `${directory}services/${lesson.id}/`;
export const slides = `${article}slides/`;
type Question = (typeof lesson.assessment)[number];

export function questionUrl(question: Question) {
  return `${slides}?${new URLSearchParams({ step: `check/${question.id}` })}`;
}

export async function selectAnswer(page: Page, question: Question, first = question.accepted[0]) {
  const stage = page.getByRole('main');
  const submit = stage.getByRole('button', { name: messages.ja.lessonCheckpointSubmit });
  await expect(stage.getByText(question.explanation, { exact: true })).toHaveCount(0);
  await expect(submit).toBeDisabled();
  await stage.locator(`input[name="${question.id}-action"][value="${first.actionId}"]`).check();
  await expect(submit).toBeDisabled();
  await stage.locator(`input[name="${question.id}-reason"][value="${first.reasonId}"]`).check();
  await submit.click();
  await expect(stage.getByText(question.explanation, { exact: true })).toBeVisible();
}
