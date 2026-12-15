import { expect, test } from 'bun:test';
import { sourceDocumentationUrl } from '../src/sourceDocumentationUrl';

test('Well-Architected moved welcome pages resolve to canonical pages', () => {
  const moved = {
    'https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html':
      'https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html',
    'https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html':
      'https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html',
  };
  for (const [source, destination] of Object.entries(moved))
    expect(sourceDocumentationUrl(source)).toBe(destination);
});
