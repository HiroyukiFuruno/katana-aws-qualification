import { expect, test } from '@playwright/test';
import lesson from '../../src/applied/serviceLessons/content/s3-protected-attachment-recovery/ja.json' with {
  type: 'json',
};
import { messages } from '../../src/messages';
import { selectAnswer } from './applied-service-lesson.helpers';
import { acceptTermsIfNeeded } from './course';
import { createSessions, type RealSession, setRealSession } from './sessions';
import { fixtureKey, gatewayOrigin } from './settings';

const t = messages.ja;
const slides = `/ja/study/applied/services/${lesson.id}/slides/`;
const saa = 'saa-c03';
const soa = 'soa-c03';

async function rpc(owner: RealSession, method: string, body: object) {
  const response = await fetch(`${gatewayOrigin}/rest/v1/rpc/${method}`, {
    method: 'POST',
    headers: {
      apikey: fixtureKey('anon'),
      Authorization: `Bearer ${owner.accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });
  expect(response.ok).toBe(true);
  return response.json();
}

function plan(certificationId: string, today: string, status: 'active' | 'cancelled' = 'active') {
  return {
    certificationId,
    status,
    startOn: today,
    deadline: null,
    weeklyMinutes: 120,
    freeWeekdays: [0, 1, 2, 3, 4, 5, 6],
    daysOff: [],
    items: [{ id: lesson.id, date: today, kind: 'applied', minutes: 40 }],
  };
}

test('a changed SAA scope does not prevent the unchanged SOA plan from recording an applied completion', async ({
  page,
}) => {
  const [member] = await createSessions();
  const today = new Date().toISOString().slice(0, 10);
  const generation = await rpc(member, 'initialize_learning_state', {});
  const savedSaa = await rpc(member, 'save_learning_plan', {
    p_expected_generation: generation,
    p_expected_revision: null,
    p_plan: plan(saa, today),
  });
  await rpc(member, 'save_learning_plan', {
    p_expected_generation: generation,
    p_expected_revision: null,
    p_plan: plan(soa, today),
  });
  const read = () => rpc(member, 'list_learning_plan_tracking', { p_expected_generation: generation });
  await page.goto(slides);
  const scope = page.waitForResponse(
    (response) => response.url().endsWith('/rpc/learning_plan_completion_scope') && response.ok(),
  );
  await setRealSession(page, member);
  await acceptTermsIfNeeded(page);
  await scope;
  const consent = page.getByRole('button', { name: t.cookieNecessary, exact: true });
  if (await consent.isVisible()) await consent.click();
  const recoverySkill = 'object-recovery';
  for (const question of lesson.assessment) {
    await page.goto(`${slides}?${new URLSearchParams({ step: `check/${question.id}` })}`);
    await selectAnswer(
      page,
      question,
      question.skillId === recoverySkill ? { actionId: 'a1', reasonId: 'r2' } : undefined,
    );
  }
  await page.getByRole('button', { name: t.lessonNext, exact: true }).click();
  await page.getByRole('button', { name: '別の設問で再確認する', exact: true }).click();
  const independent = lesson.reassessment.find((question) => question.skillId === recoverySkill);
  if (!independent) throw new Error('S3 must provide an independent recovery exercise.');
  await rpc(member, 'save_learning_plan', {
    p_expected_generation: generation,
    p_expected_revision: savedSaa.revision,
    p_plan: plan(saa, today, 'cancelled'),
  });
  await selectAnswer(page, independent);
  await expect
    .poll(async () => (await read()).observations)
    .toMatchObject([{ certificationId: soa, activityId: lesson.id, kind: 'applied' }]);
  expect((await read()).observations).toHaveLength(1);
});
