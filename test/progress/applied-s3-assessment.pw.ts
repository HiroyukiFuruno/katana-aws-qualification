import { expect, test } from '@playwright/test';
import lesson from '../../src/applied/serviceLessons/content/s3-protected-attachment-recovery/ja.json' with {
  type: 'json',
};
import { localePath } from '../../src/locales';
import { messages } from '../../src/messages';
import { acceptTermsIfNeeded, selectAnswer } from './applied-service-lesson.helpers';
import { acceptTermsIfNeeded as acceptCourseTerms } from './course';

const slides = localePath('ja', 'study/applied/services/s3-protected-attachment-recovery/slides');

function stepUrl(step: string) {
  return `${slides}?${new URLSearchParams({ step })}`;
}

test.use({ viewport: { width: 320, height: 844 } });

test('S3 requires reasoning before explanations and persists completion after independent recovery', async ({
  page,
}) => {
  await page.goto('/ja/study/applied/');
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  const guide = page.getByRole('region', { name: 'AWSサービスから探す' });
  await guide.getByRole('button', { name: 'Amazon S3', exact: true }).click();
  await guide.getByRole('link', { name: lesson.title, exact: true }).click();
  await expect(page).toHaveURL(slides);
  await acceptTermsIfNeeded(page);
  await page.getByRole('checkbox', { name: messages.ja.progressStorageAllow }).check();

  const next = page.getByRole('button', { name: messages.ja.lessonNext, exact: true });
  const result = page.getByRole('main').getByRole('status');
  const recover = 'object-recovery';
  for (const question of lesson.assessment) {
    await page.goto(stepUrl(`check/${question.id}`));
    if (question.skillId === recover) {
      await selectAnswer(page, question, { actionId: 'a1', reasonId: 'r2' });
    } else {
      await selectAnswer(page, question);
      await expect(result).toHaveText(messages.ja.correct);
    }
  }
  await next.click();
  await expect(result.filter({ hasText: '確認が必要な技能' })).toBeVisible();
  const retry = lesson.reassessment.find((question) => question.skillId === recover);
  if (!retry) throw new Error('Missing independent S3 recovery question');
  await page.getByRole('button', { name: '別の設問で再確認する', exact: true }).click();
  await expect(page.getByText(retry.scenario, { exact: true })).toBeVisible();
  await selectAnswer(page, retry);
  await next.click();
  await expect(result.filter({ hasText: '学習完了' })).toBeVisible();
  await page.reload();
  await expect(result.filter({ hasText: '学習完了' })).toBeVisible();
  await page.goto('/ja/study/applied/services/iam-ecs-s3-access/slides/?step=result');
  await expect(result.filter({ hasText: '確認が必要な技能' })).toBeVisible();
});

test('passing delete-marker recovery does not pass overwrite or permanent-deletion recovery', async ({
  page,
}) => {
  await page.goto(slides);
  await acceptCourseTerms(page);
  await page.getByRole('button', { name: '必要なもののみ' }).click();
  await page.getByRole('checkbox', { name: messages.ja.progressStorageAllow }).check();
  const initialSkills = new Set([
    'private-access',
    'encryption-access',
    'object-recovery',
    'retention-protection',
  ]);
  for (const question of lesson.assessment.filter(({ skillId }) => initialSkills.has(skillId))) {
    await page.goto(stepUrl(`check/${question.id}`));
    await acceptCourseTerms(page);
    await selectAnswer(page, question);
  }

  await page.goto(stepUrl('result'));
  const main = page.getByRole('main');
  await expect(main.getByRole('status')).toHaveText('確認が必要な技能');
  const missing = lesson.skills.filter(({ id }) => !initialSkills.has(id));
  expect(missing.map(({ id }) => id)).toEqual([
    'overwritten-content-recovery',
    'deleted-content-recovery',
  ]);
  for (const skill of missing)
    await expect(main.getByRole('listitem').filter({ hasText: skill.outcome })).toBeVisible();
  for (const question of lesson.assessment.filter(({ skillId }) => !initialSkills.has(skillId))) {
    await page.goto(stepUrl(`check/${question.id}`));
    await acceptCourseTerms(page);
    await selectAnswer(page, question);
  }
  await page.goto(stepUrl('result'));
  await expect(main.getByRole('status').filter({ hasText: /^学習完了$/u })).toBeVisible();
});
