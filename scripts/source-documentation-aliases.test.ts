import { expect, test } from 'bun:test';
import { localizedDocumentationSource, sourceDocumentationUrl } from '../src/sourceDocumentationUrl';

test('RFC and retired AWS sources resolve to current canonical pages', () => {
  expect(sourceDocumentationUrl('https://www.rfc-editor.org/rfc/rfc768')).toBe(
    'https://www.rfc-editor.org/rfc/rfc768.html',
  );
  expect(
    sourceDocumentationUrl('https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints.html'),
  ).toBe('https://docs.aws.amazon.com/vpc/latest/privatelink/concepts.html');
  expect(
    sourceDocumentationUrl(
      'https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html',
    ),
  ).toBe(
    'https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html',
  );
  expect(
    sourceDocumentationUrl(
      'https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html',
    ),
  ).toBe('https://docs.aws.amazon.com/lambda/latest/dg/testing-guide.html');
});

test('Japanese display aliases remain localized', () => {
  expect(
    localizedDocumentationSource(
      {
        url: 'https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints.html',
        label: 'PrivateLink',
      },
      'ja',
    ).url,
  ).toBe('https://docs.aws.amazon.com/ja_jp/vpc/latest/privatelink/concepts.html');
  expect(
    localizedDocumentationSource(
      {
        url: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html',
        label: 'Schema changes',
      },
      'ja',
    ).url,
  ).toBe('https://aws.amazon.com/jp/builders-library/ensuring-rollback-safety-during-deployments/');
});
