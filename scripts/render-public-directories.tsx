import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { renderToStaticMarkup } from 'react-dom/server';
import AppliedPages from '../src/applied/AppliedPages.tsx';
import {
  appliedDirectory,
  appliedIndexPage,
  appliedPageMetadata,
  appliedStudyPages,
} from '../src/applied/routes.ts';
import { appliedServiceLesson, serviceLessonPages } from '../src/applied/serviceLessons/routes.ts';
import type { ServiceLesson } from '../src/applied/serviceLessons/types.ts';
import { certifications, studyCourses } from '../src/certifications.ts';
import type { SiteContent } from '../src/contentTypes.ts';
import type { DeliveryIndexAsset } from '../src/fundamentals/delivery/artifactTypes.ts';
import { localePath, locales } from '../src/locales.ts';
import { messages } from '../src/messages.ts';
import { qualificationLearningPath } from '../src/qualificationLearning/routes.ts';
import { StudyEntryCards } from '../src/StudyEntryCards.tsx';
import { renderQualificationDirectories } from './render-qualification-directories.tsx';

async function insert(locale: (typeof locales)[number], page: string, content: string) {
  const path = join('dist', localePath(locale, page), 'index.html');
  const html = await readFile(path, 'utf8');
  const root = /<div id="root">(?:<main[\s\S]*?<\/main>)?<\/div>/;
  if (!root.test(html)) throw new Error(`Missing static root: ${locale}/${page}`);
  await writeFile(path, html.replace(root, `<div id="root">${content}</div>`));
}

for (const locale of locales) {
  const copy = messages[locale];
  const site = JSON.parse(
    await readFile(`public/translations/${locale}/site.json`, 'utf8'),
  ) as SiteContent;
  await insert(
    locale,
    'study',
    renderToStaticMarkup(
      <main id="main" className="shell">
        <h1>{copy.study}</h1>
        <p>{copy.studyPathsIntro}</p>
        <StudyEntryCards locale={locale} />
      </main>,
    ),
  );
  for (const page of appliedStudyPages) {
    const metadata = appliedPageMetadata(locale, page);
    await insert(
      locale,
      page,
      page === appliedIndexPage
        ? renderToStaticMarkup(<AppliedPages page={page} locale={locale} />)
        : renderToStaticMarkup(
            <main id="main" className="shell applied-case">
              <article className="applied-case-article">
                <h1>{metadata?.title}</h1>
                <p>{metadata?.description}</p>
              </article>
            </main>,
          ),
    );
  }
  for (const page of serviceLessonPages) {
    const service = appliedServiceLesson(locale, page);
    if (!service) throw new Error(`Missing applied service entry: ${locale}/${page}`);
    const path = `src/applied/serviceLessons/content/${service.id}/${locale}.json`;
    const lesson = JSON.parse(await readFile(path, 'utf8')) as ServiceLesson;
    await insert(
      locale,
      page,
      renderToStaticMarkup(
        <main id="main" className="shell applied-case">
          <article className="applied-case-article">
            <h1>{lesson.title}</h1>
            <p>{lesson.objective}</p>
          </article>
        </main>,
      ),
    );
  }
  await renderQualificationDirectories(locale, insert);
  const indexPath =
    locale === 'ja'
      ? 'public/fundamentals/delivery/index.json'
      : `public/translations/${locale}/fundamentals/delivery/index.json`;
  const lessons = JSON.parse(await readFile(indexPath, 'utf8')) as DeliveryIndexAsset;
  await insert(
    locale,
    'study/fundamentals',
    renderToStaticMarkup(
      <main id="main" className="shell">
        <h1>{copy.learnFundamentals}</h1>
        <p>{copy.fundamentalsEntry}</p>
        <a href={localePath(locale, appliedIndexPage)}>{appliedDirectory(locale).title}</a>
        <ul>
          {lessons.units
            .filter((unit) => unit.state === 'published')
            .map((unit) => (
              <li key={unit.unitId}>
                <a href={localePath(locale, `study/fundamentals/${unit.slug}`)}>{unit.title}</a>
                <p>{unit.objective}</p>
              </li>
            ))}
        </ul>
      </main>,
    ),
  );
  for (const [page, entries, title] of [
    ['certifications', certifications, copy.certGuides],
    ['study/questions', studyCourses, copy.qualificationStudy],
    ['study/exams', studyCourses, copy.exam],
  ] as const) {
    await insert(
      locale,
      page,
      renderToStaticMarkup(
        <main id="main" className="shell">
          <h1>{title}</h1>
          {page !== 'certifications' && (
            <p>{page === 'study/exams' ? copy.mockStudyEntry : copy.qualificationStudyEntry}</p>
          )}
          <a href={localePath(locale, 'certifications/overview')}>{copy.certOverviewTitle}</a>
          {page === 'certifications' && (
            <ul>
              {entries.map((cert) => (
                <li key={cert.id}>
                  <a href={localePath(locale, `certifications/${cert.id}`)}>
                    {site.certifications[cert.id]?.name ?? cert.name} ({cert.id.toUpperCase()})
                  </a>
                </li>
              ))}
            </ul>
          )}
        </main>,
      ),
    );
  }
  for (const cert of studyCourses) {
    const info = site.certifications[cert.id];
    if (!info) throw new Error(`Missing course content: ${locale}/${cert.id}`);
    await insert(
      locale,
      `study/${cert.id}`,
      renderToStaticMarkup(
        <main id="main" className="shell">
          <h1>
            {info.name} ({cert.id.toUpperCase()})
          </h1>
          <p>{info.focus}</p>
          <a href={localePath(locale, 'study/questions')}>{copy.learnFromQuestions}</a>
        </main>,
      ),
    );
  }
  for (const cert of certifications) {
    const guide = site.guides[cert.id];
    const info = site.certifications[cert.id];
    if (!guide || !info) throw new Error(`Missing certification content: ${locale}/${cert.id}`);
    await insert(
      locale,
      `certifications/${cert.id}`,
      renderToStaticMarkup(
        <main id="main" className="shell">
          <h1>
            {info.name} ({cert.id.toUpperCase()})
          </h1>
          <h2>{copy.certScope}</h2>
          <p>{guide.scope}</p>
          <h2>{copy.certDifficulty}</h2>
          <p>{guide.why}</p>
          <h2>{copy.certAudience}</h2>
          <p>{guide.audience}</p>
          <a href={localePath(locale, 'certifications')}>{copy.backCertGuides}</a>
          {cert.course && (
            <a
              href={qualificationLearningPath(locale, cert.id) ?? localePath(locale, `study/${cert.id}`)}
            >
              {copy.openCourse}
            </a>
          )}
        </main>,
      ),
    );
  }
}
