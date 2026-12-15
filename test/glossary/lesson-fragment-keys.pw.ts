import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import type { DeliveryUnitAsset } from '../../src/fundamentals/delivery/artifactTypes';
import { parseDeliveryIndex } from '../../src/fundamentals/delivery/loadIndex';
import { parseDeliveryUnit } from '../../src/fundamentals/delivery/loadUnit';

const root = new URL('../../public/fundamentals/delivery/', import.meta.url);
const index = parseDeliveryIndex(JSON.parse(readFileSync(new URL('index.json', root), 'utf8')));
const cases = [
  ['observability', 'objectives', false],
  ['cloud-concepts', 'tradeoffs', true],
  ['routing-connectivity', 'route-selection', true],
  ['routing-connectivity', 'internet-egress', true],
  ['observability', 'objectives', true],
  ['networking-basics', 'http-tls', true, 'fundamentals.networking-basics.checkpoint.http-tls.v1'],
  ['networking-basics', 'diagnosis', true, 'fundamentals.networking-basics.checkpoint.diagnosis.v1'],
] as const;

function fixture(slug: string): DeliveryUnitAsset {
  const entry = index.units.find((unit) => unit.slug === slug);
  if (!entry) throw new Error(`Missing published unit: ${slug}`);
  return parseDeliveryUnit(JSON.parse(readFileSync(new URL(`${slug}.json`, root), 'utf8')), entry);
}

for (const [slug, section, repeat, questionId] of cases) {
  const asset = fixture(slug);
  const readings = asset.steps.filter(
    (step) => step.kind === 'reading' && step.sectionId === section && step.blocks.length,
  );
  const split = readings.find(
    (step) => new Set(step.blocks.map((block) => block.contentRef)).size < step.blocks.length,
  );
  const target = split ?? (repeat ? readings[0] : undefined);
  const adjacent = asset.steps.find(
    (step) => step.blocks.length && step.sectionId && step.sectionId !== section,
  );
  if (!target || !adjacent) throw new Error(`Missing reading step: ${slug}/${section}`);
  if (repeat) target.blocks = [...target.blocks, target.blocks[0]];
  const id = target.id;
  expect(new Set(target.blocks.map((block) => block.contentRef)).size).toBeLessThan(
    target.blocks.length,
  );
  for (const renderer of ['reading', 'related']) {
    test(`${slug}/${section}/${repeat ? 'repeat' : 'published'}: ${renderer} retains split fragments across updates`, async ({
      page,
    }) => {
      const warnings: string[] = [];
      const errors: string[] = [];
      page.on('console', (message) => {
        if (message.type() === 'error' && message.text().includes('same key'))
          warnings.push(message.text());
      });
      page.on('pageerror', (error) => errors.push(error.message));
      const params = new URLSearchParams({
        unit: asset.unit.id,
        step: id,
        renderer,
        repeat: String(repeat),
      });
      if (questionId) params.set('questionId', questionId);
      await page.goto(`/test/glossary/lesson-fragment-keys-browser.html?${params}`);
      const main = page.locator('main');
      const paragraphs =
        renderer === 'reading'
          ? main.locator('.lesson-reading-block > p')
          : main.locator('.lesson-related-content > section > p');
      const expected = (step: typeof target) =>
        (renderer === 'reading'
          ? step.blocks
          : asset.steps
              .filter(
                (reading) =>
                  reading.kind !== 'checkpoint' &&
                  reading.kind !== 'final' &&
                  reading.sectionId === step.sectionId,
              )
              .flatMap((reading) => reading.blocks)
        ).map((block) => block.text);
      if (renderer === 'related') await page.locator('summary').click();
      await expect(main).toHaveAttribute('data-step', target.id);
      await expect(paragraphs).toHaveText(expected(target));
      await page.getByRole('button', { name: 'Rerender', exact: true }).click();
      await expect(main).toHaveAttribute('data-revision', '1');
      await expect(paragraphs).toHaveText(expected(target));
      await page.getByRole('button', { name: 'Adjacent step', exact: true }).click();
      await expect(main).toHaveAttribute('data-step', adjacent.id);
      await expect(paragraphs).toHaveText(expected(adjacent));
      await page.getByRole('button', { name: 'Target step', exact: true }).click();
      await expect(main).toHaveAttribute('data-step', target.id);
      await expect(paragraphs).toHaveText(expected(target));
      expect(errors).toEqual([]);
      expect(warnings).toEqual([]);
    });
  }
}

test('cloud concept related reading exposes the on-demand official source overrides', async ({
  page,
}) => {
  await page.goto(
    '/test/glossary/lesson-fragment-keys-browser.html?unit=fundamentals.cloud-concepts&step=fundamentals.cloud-concepts:section:on-demand:concept:1&renderer=related',
  );
  await page.locator('summary').click();
  const links = page.locator('.lesson-related-content a');
  await expect(links).toHaveCount(4);
  const hrefs = await links.evaluateAll((elements) =>
    elements.map((element) => element.getAttribute('href')),
  );
  expect(hrefs).toEqual(
    expect.arrayContaining([
      'https://aws.amazon.com/jp/ec2/pricing/on-demand/',
      'https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html',
      'https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/using-regions-availability-zones.html',
    ]),
  );
});
