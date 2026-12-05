import { readFile } from 'node:fs/promises';
import type { Locale } from '../src/locales.ts';
import type { Message } from '../src/messages.ts';

type TermsCopy = Pick<Message, 'termsOfUse' | 'termsDraftNotice'> & { siteName: string };

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export async function staticTermsMarkup(locale: Locale, copy: TermsCopy) {
  const path =
    locale === 'ja'
      ? 'docs/plans/20261203_terms_of_use.md'
      : `docs/plans/20261203_terms_of_use.${locale}.md`;
  const draft = await readFile(path, 'utf8');
  const metadata = (draft.split('\n\n')[1] ?? '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .join(' · ');
  const sections = draft
    .split('\n## ')
    .slice(1, 7)
    .map((part) => {
      const [title, ...paragraphs] = part.trim().split('\n\n');
      return `<section><h2>${escapeHtml(title)}</h2>${paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}</section>`;
    })
    .join('');
  return `<main id="main" class="shell"><h1>${escapeHtml(copy.termsOfUse)}</h1><article lang="${locale}"><p>${escapeHtml(copy.termsDraftNotice)}</p><p>${escapeHtml(metadata)}</p>${sections}</article></main>`;
}
