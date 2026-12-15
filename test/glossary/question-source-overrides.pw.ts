import { expect, test } from '@playwright/test';

const sourceOverrideCases = [
  {
    name: 'cloud tradeoffs',
    unit: 'fundamentals.cloud-concepts',
    step: 'fundamentals.cloud-concepts:section:tradeoffs:concept:1',
    sources: [
      'https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html',
      'https://aws.amazon.com/jp/ec2/pricing/on-demand/',
    ],
  },
  {
    name: 'TCP and TLS',
    unit: 'fundamentals.networking-basics',
    step: 'fundamentals.networking-basics:section:transport:concept:1',
    questionId: 'fund-network-103',
    sources: [
      'https://www.rfc-editor.org/rfc/rfc9293.html',
      'https://www.rfc-editor.org/rfc/rfc9846.html',
    ],
  },
  {
    name: 'HTTP and TLS',
    unit: 'fundamentals.networking-basics',
    step: 'fundamentals.networking-basics:section:http-tls:concept:1',
    questionId: 'fund-network-104',
    sources: [
      'https://www.rfc-editor.org/rfc/rfc9110.html',
      'https://www.rfc-editor.org/rfc/rfc9846.html',
    ],
  },
  {
    name: 'HTTP resource diagnosis',
    unit: 'fundamentals.networking-basics',
    step: 'fundamentals.networking-basics:section:http-tls:concept:1',
    questionId: 'fund-network-106',
    sources: [
      'https://www.rfc-editor.org/rfc/rfc9110.html',
      'https://www.rfc-editor.org/rfc/rfc9846.html',
    ],
  },
  {
    name: 'TLS diagnosis',
    unit: 'fundamentals.networking-basics',
    step: 'fundamentals.networking-basics:section:diagnosis:concept:1',
    questionId: 'fundamentals.networking-basics.checkpoint.diagnosis.v1',
    sources: ['https://www.rfc-editor.org/rfc/rfc9525.html'],
  },
  {
    name: 'testing levels',
    unit: 'fundamentals.testing-quality',
    step: 'fundamentals.testing-quality:section:test-levels:concept:1',
    sources: ['https://docs.aws.amazon.com/wellarchitected/latest/framework/rel08-bp02.html'],
  },
  {
    name: 'golden signals',
    unit: 'fundamentals.observability',
    step: 'fundamentals.observability:section:golden-signals:concept:1',
    sources: ['https://sre.google/sre-book/monitoring-distributed-systems/'],
  },
  {
    name: 'observability golden signals question',
    unit: 'fundamentals.observability',
    step: 'fundamentals.observability:section:golden-signals:concept:1',
    questionId: 'fund-observe-104',
    sources: ['https://sre.google/sre-book/monitoring-distributed-systems/'],
  },
  {
    name: 'CloudFront certificate',
    unit: 'fundamentals.domain-dns',
    step: 'fundamentals.domain-dns:section:boundary:concept:1',
    questionId: 'fund-dns-104',
    sources: [
      'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html',
    ],
  },
  {
    name: 'CloudFront 502',
    unit: 'fundamentals.domain-dns',
    step: 'fundamentals.domain-dns:section:boundary:concept:1',
    questionId: 'fund-dns-108',
    sources: [
      'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html',
    ],
  },
] as const;

for (const { name, unit, step, questionId, sources } of sourceOverrideCases) {
  test(`${name} related reading exposes direct supplemental sources`, async ({ page }) => {
    const params = new URLSearchParams({ unit, step, renderer: 'related' });
    if (questionId) params.set('questionId', questionId);
    await page.goto(`/test/glossary/lesson-fragment-keys-browser.html?${params}`);
    await page.locator('summary').click();
    const hrefs = await page
      .locator('.lesson-related-content a')
      .evaluateAll((elements) => elements.map((element) => element.getAttribute('href')));
    expect(hrefs).toEqual(expect.arrayContaining(sources));
  });
}
