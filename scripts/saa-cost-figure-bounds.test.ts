import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';

const figures = [
  'public/qualification-learning/figures/saa-c03/saa-cost-comparison.svg',
  'public/qualification-learning/figures/saa-c03/saa-cost-comparison.ja.svg',
];

function getAttribute(attributes: string, name: string): number {
  const value = attributes.match(new RegExp(`${name}="([0-9.]+)"`, 'u'))?.[1];
  if (!value) {
    throw new Error(`Missing numeric SVG attribute: ${name}`);
  }
  return Number(value);
}

test('SAA cost figures keep every text line inside the SVG viewport', () => {
  for (const figure of figures) {
    const svg = readFileSync(figure, 'utf8');
    const viewBox = svg.match(/viewBox="0 0 ([0-9.]+) ([0-9.]+)"/u);
    expect(viewBox).not.toBeNull();
    const width = Number(viewBox?.[1]);
    const height = Number(viewBox?.[2]);

    for (const match of svg.matchAll(/<text\s+([^>]+)>([^<]*)<\/text>/gu)) {
      const attributes = match[1];
      const text = match[2].trim();
      const x = getAttribute(attributes, 'x');
      const y = getAttribute(attributes, 'y');
      const fontSize = getAttribute(attributes, 'font-size');
      const estimatedWidth = text.length * fontSize * 0.58;
      expect(x + estimatedWidth, `${figure}: ${text}`).toBeLessThanOrEqual(width - 8);
      expect(y + fontSize, `${figure}: ${text}`).toBeLessThanOrEqual(height - 8);
    }
  }
});
