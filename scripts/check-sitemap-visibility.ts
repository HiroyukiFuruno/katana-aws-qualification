import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { localePath, locales } from '../src/locales.ts';
import {
  accountPages,
  privateLessonPages,
  publishedPages,
  searchIndexablePages,
} from '../src/routes.ts';

const origin = 'https://kaq.katana-projects.org';
const sitemap = await readFile('dist/sitemap.xml', 'utf8');
const actual = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/gu)].map(([, url]) => url).sort();
const expected = locales
  .flatMap((locale) => searchIndexablePages.map((page) => `${origin}${localePath(locale, page)}`))
  .sort();
assert.deepEqual(actual, expected, 'sitemap must contain only public overview URLs');

for (const locale of locales) {
  for (const page of publishedPages) {
    const html = await readFile(join('dist', localePath(locale, page), 'index.html'), 'utf8');
    const path = localePath(locale, page);
    if (searchIndexablePages.includes(page)) {
      assert(html.includes(`<link rel="canonical" href="${origin}${path}">`), path);
      assert(html.includes(`hreflang="${locale}"`), path);
      continue;
    }
    assert(html.includes('<meta name="robots" content="noindex, follow">'), path);
    assert(!html.includes('rel="canonical"') && !html.includes('hreflang='), path);
    assert(!sitemap.includes(`<loc>${origin}${path}</loc>`), path);
  }
  for (const page of [...accountPages, ...privateLessonPages]) {
    const path = localePath(locale, page);
    const html = await readFile(join('dist', path, 'index.html'), 'utf8');
    assert(html.includes('name="robots" content="noindex, nofollow"'), path);
    assert(!html.includes('rel="canonical"') && !sitemap.includes(`<loc>${origin}${path}</loc>`), path);
  }
}

console.log(`Validated public sitemap and noindex boundaries in ${locales.length} locales`);
