import { expect, test } from 'bun:test';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const locales = ['ja', 'en', 'de', 'es', 'fr', 'it', 'ko', 'pt', 'zh-CN', 'zh-TW'] as const;
const ids = [
  'clf-c02-concept01-007',
  'clf-c02-concept01-008',
  'clf-c02-concept01-009',
  'clf-c02-concept01-010',
  'clf-c02-concept01-011',
  'clf-c02-concept01-012',
  'clf-c02-concept01-agent-001',
  'clf-c02-concept01-agent-002',
  'clf-c02-concept01-agent-003',
  'clf-c02-sec01-001',
] as const;

function digest(question: Record<string, unknown>): string {
  return createHash('sha256').update(JSON.stringify(question)).digest('hex');
}

function questions(locale: (typeof locales)[number]): Record<string, unknown>[] {
  const path =
    locale === 'ja'
      ? 'public/courses/clf-c02/mock-2026-11.json'
      : `public/translations/${locale}/courses/clf-c02/mock-2026-11.json`;
  return JSON.parse(readFileSync(path, 'utf8')) as Record<string, unknown>[];
}

test('CLF audit document question SHA values match every current locale asset', () => {
  const document = readFileSync('docs/reviews/20261216-clf-c02-next10-independent-audit.md', 'utf8');
  for (const id of ids) {
    const section = document.split(`### \`${id}\``)[1]?.split('\n### ')[0] ?? '';
    const digestLine = section.split('\n').find((line) => line.startsWith('Question SHA: '));
    expect(digestLine, `missing digest section: ${id}`).toBeDefined();
    const listed = Object.fromEntries(
      (digestLine?.replace(/^Question SHA: `|`$/g, '') ?? '')
        .split(' ')
        .map((value) => value.split(':')),
    );
    for (const locale of locales) {
      const question = questions(locale).find((candidate) => candidate.id === id);
      expect(question, `missing ${id}/${locale}`).toBeDefined();
      expect(digest(question ?? {}), `${id}/${locale}`).toBe(listed[locale]);
    }
  }
});
