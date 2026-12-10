import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { awsAnnouncementLink } from '../src/announcements/awsSource.ts';
import { appliedArticleForSlides, appliedPageMetadata } from '../src/applied/routes.ts';
import { localePath, locales } from '../src/locales.ts';
import { type Message, messages } from '../src/messages.ts';
import { qualificationLearningRoute } from '../src/qualificationLearning/routes.ts';
import {
  accountTitle,
  privateLessonPages,
  publishedLocalesFor,
  publishedPages,
  searchIndexablePages,
} from '../src/routes.ts';
import { localizedBuildContent } from './localized-build-content.ts';
import { indexTitles } from './search-page-titles.ts';
import { staticTermsMarkup } from './static-terms.ts';

const origin = 'https://kaq.katana-projects.org';
const template = await readFile('dist/index.html', 'utf8');
const published: string[] = [];
const indexablePages = new Set(searchIndexablePages);
function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}
function descriptionFor(entry: string, dictionary: Record<Message, string>, localized?: string) {
  if (localized) return localized;
  if (entry === 'announcements') return dictionary.announcementsDescription;
  if (entry === 'glossary') return dictionary.glossaryIntro;
  if (entry === 'certifications/overview') return dictionary.certOverviewDescription;
  return dictionary.landingDescription;
}
for (const locale of locales) {
  const dictionary = messages[locale];
  const content = await localizedBuildContent(locale);
  for (const entry of publishedPages) {
    const supported = publishedLocalesFor(entry);
    if (!supported.includes(locale)) continue;
    const path = localePath(locale, entry);
    const indexable = indexablePages.has(entry);
    const lesson = await content.lessonFor(entry);
    const applied = appliedPageMetadata(locale, entry);
    const qualification = qualificationLearningRoute(locale, entry);
    const baseTitle = Object.hasOwn(indexTitles, entry)
      ? dictionary[indexTitles[entry as keyof typeof indexTitles]]
      : (applied?.title ?? qualification?.title ?? (await content.titleFor(entry)));
    if (!baseTitle) throw new Error(`Missing title for ${entry}`);
    const alternateLinks = (indexable ? [...supported, 'x-default'] : [])
      .map(
        (alternate) =>
          `<link rel="alternate" hreflang="${alternate}" href="${origin}${localePath(alternate === 'x-default' ? 'en' : alternate, entry)}">`,
      )
      .join('\n');
    const description = escapeHtml(
      descriptionFor(
        entry,
        dictionary,
        lesson?.description ??
          applied?.description ??
          qualification?.description ??
          content.descriptionFor(entry),
      ),
    );
    const staticBody =
      entry === 'announcements'
        ? `<main id="main"><h1>${escapeHtml(dictionary.announcements)}</h1><p>${description}</p><a href="${escapeHtml(awsAnnouncementLink(locale))}">${escapeHtml(dictionary.announcementsAws)}</a></main>`
        : entry === 'terms'
          ? await staticTermsMarkup(locale, dictionary)
          : lesson
            ? `<main data-static-lesson="true"><article><h1>${escapeHtml(lesson.body.heading)}</h1><p data-static-overview="true">${escapeHtml(lesson.body.overview)}</p></article></main>`
            : '';
    const html = template
      .replace('lang="en"', `lang="${locale}"`)
      .replace(
        /<title>[^<]+<\/title>/,
        `<title>${escapeHtml(baseTitle)} | ${escapeHtml(dictionary.siteName)}</title>`,
      )
      .replace(
        /<meta name="description" content="[^"]*">/,
        `<meta name="description" content="${description}">`,
      )
      .replace(
        /<link rel="canonical" href="[^"]*">/,
        indexable
          ? `<link rel="canonical" href="${origin}${path}">\n${alternateLinks}`
          : '<meta name="robots" content="noindex, follow">',
      )
      .replace('<div id="root"></div>', `<div id="root">${staticBody}</div>`);
    const directory = join('dist', path);
    await mkdir(directory, { recursive: true });
    await writeFile(join(directory, 'index.html'), html);
    if (indexable) published.push(origin + path);
  }
}
for (const locale of locales) {
  const dictionary = messages[locale];
  for (const [entry, title] of Object.entries(accountTitle)) {
    const path = localePath(locale, entry);
    const html = template
      .replace('lang="en"', `lang="${locale}"`)
      .replace(
        /<title>[^<]+<\/title>/,
        `<title>${escapeHtml(dictionary[title])} | ${escapeHtml(dictionary.siteName)}</title>`,
      )
      .replace(
        /<meta name="description" content="[^"]*">/,
        `<meta name="description" content="${escapeHtml(dictionary.accountSsoOnly)}">`,
      )
      .replace(/<link rel="canonical" href="[^"]*">/, '')
      .replace(
        '</head>',
        '<meta name="robots" content="noindex, nofollow"><meta name="referrer" content="no-referrer"></head>',
      );
    const directory = join('dist', path);
    await mkdir(directory, { recursive: true });
    await writeFile(join(directory, 'index.html'), html);
  }
}
for (const locale of locales) {
  const content = await localizedBuildContent(locale);
  for (const entry of privateLessonPages) {
    const article = appliedArticleForSlides(entry);
    const title = article
      ? appliedPageMetadata(locale, article)?.title
      : (qualificationLearningRoute(locale, entry)?.title ?? (await content.titleFor(entry)));
    const path = localePath(locale, entry);
    const directory = join('dist', path);
    await mkdir(directory, { recursive: true });
    const html = template
      .replace('lang="en"', `lang="${locale}"`)
      .replace(
        /<title>[^<]+<\/title>/,
        `<title>${escapeHtml(title ?? messages[locale].learnFundamentals)} | ${escapeHtml(messages[locale].siteName)}</title>`,
      )
      .replace(/<link rel="canonical" href="[^"]*">/, '')
      .replace(
        '</head>',
        '<meta name="robots" content="noindex, nofollow"><meta name="referrer" content="no-referrer"></head>',
      );
    await writeFile(join(directory, 'index.html'), html);
  }
}
await writeFile(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${published.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}\n</urlset>\n`,
);
