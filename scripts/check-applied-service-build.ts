import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { appliedIndexPage, appliedSlideHref } from '../src/applied/routes.ts';
import { appliedServiceLesson, serviceLessonPages } from '../src/applied/serviceLessons/routes.ts';
import type { ServiceLesson } from '../src/applied/serviceLessons/types.ts';
import { imageForSlot, imagePlacementsFor, imageSlot } from '../src/images/catalog.ts';
import { localePath, locales } from '../src/locales.ts';

const origin = 'https://kaq.katana-projects.org';
const readHtml = (path: string) => readFile(`dist${path}index.html`, 'utf8');

export async function checkAppliedServiceLessons(sitemap: string) {
  assert(serviceLessonPages.length > 0, 'No published applied service lessons');
  const observedImages = new Set<string>();
  for (const locale of locales) {
    const directory = await readHtml(localePath(locale, appliedIndexPage));
    const site = JSON.parse(await readFile(`dist/translations/${locale}/site.json`, 'utf8'));
    const glossary = new Set(site.glossary.map(({ term }: { term: string }) => term));
    for (const page of serviceLessonPages) {
      const entry = appliedServiceLesson(locale, page);
      assert(entry, `${locale}/${page}`);
      const lesson = JSON.parse(
        await readFile(`src/applied/serviceLessons/content/${entry.id}/${locale}.json`, 'utf8'),
      ) as ServiceLesson;
      const slidePath = appliedSlideHref(entry.href);
      const article = await readHtml(entry.href);
      const slides = await readHtml(slidePath);
      assert(
        directory.includes(`href="${entry.href}"`) && directory.includes(`href="${slidePath}"`),
        entry.href,
      );
      assert(article.includes(`href="${slidePath}"`) && article.includes('<article'), entry.href);
      assert(article.includes(`rel="canonical" href="${origin}${entry.href}"`), entry.href);
      assert(sitemap.includes(`<loc>${origin}${entry.href}</loc>`), entry.href);
      for (const other of locales)
        assert(
          article.includes(`hreflang="${other}" href="${origin}${localePath(other, page)}"`),
          entry.href,
        );
      assert(slides.includes('content="noindex, nofollow"') && !sitemap.includes(slidePath), slidePath);
      assert(lesson.practice.length > 0 && lesson.assessment.length > 0, entry.href);
      for (const item of [...lesson.practice, ...lesson.assessment, ...lesson.reassessment])
        assert(!article.includes(item.explanation) && !slides.includes(item.explanation), item.id);
      for (const { slug } of lesson.prerequisites) {
        const path = localePath(locale, `study/fundamentals/${slug}`);
        assert(article.includes(`href="${path}"`), path);
        await access(`dist${path}index.html`);
      }
      for (const { id } of lesson.relatedCases) {
        const path = localePath(locale, `${appliedIndexPage}/${id}`);
        assert(article.includes(`href="${path}"`), path);
        await access(`dist${path}index.html`);
      }
      for (const term of lesson.glossaryTerms) assert(glossary.has(term), `${locale}/${term}`);
      for (const { id } of lesson.sections) {
        const slot = imageSlot('applied-service', lesson.id, id);
        const image = imageForSlot(slot, locale);
        if (!image) continue;
        observedImages.add(slot);
        assert(image.language === (locale === 'ja' ? 'ja' : 'en'), slot);
        assert(article.includes(`src="${image.src}"`), slot);
        await access(`dist${image.src}`);
      }
    }
  }
  assert.deepEqual([...observedImages].sort(), imagePlacementsFor('applied-service').sort());
  console.log(
    `Validated ${serviceLessonPages.length} service lessons, ${observedImages.size} service diagrams and slide entry routes in ${locales.length} locales`,
  );
}
