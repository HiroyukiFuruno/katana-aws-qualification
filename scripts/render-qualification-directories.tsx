import { readFile } from 'node:fs/promises';
import { renderToStaticMarkup } from 'react-dom/server';
import type { Locale } from '../src/locales.ts';
import { LearningDirectory } from '../src/qualificationLearning/LearningViews.tsx';
import {
  qualificationLearningPages,
  qualificationLearningRoute,
} from '../src/qualificationLearning/routes.ts';
import type { StudyUnit } from '../src/qualificationLearning/types.ts';

function StaticQualificationOverview({
  route,
  unit,
}: {
  route: NonNullable<ReturnType<typeof qualificationLearningRoute>>;
  unit?: StudyUnit;
}) {
  return (
    <main className="shell qualification-lesson" id="main">
      <article>
        <h1>{unit?.title ?? route.course.title}</h1>
        <p data-static-overview="true">{unit?.objective ?? route.course.description}</p>
      </article>
    </main>
  );
}

export async function renderQualificationDirectories(
  locale: Locale,
  insert: (locale: Locale, page: string, content: string) => Promise<void>,
) {
  for (const page of qualificationLearningPages) {
    const route = qualificationLearningRoute(locale, page);
    if (!route) throw new Error(`Missing qualification curriculum route: ${locale}/${page}`);
    const unit =
      route.unitId &&
      (JSON.parse(
        await readFile(
          `src/qualificationLearning/content/${route.courseId}/${locale}/${route.unitId}.json`,
          'utf8',
        ),
      ) as StudyUnit | undefined);
    await insert(
      locale,
      page,
      renderToStaticMarkup(
        route.unitId ? (
          <StaticQualificationOverview route={route} unit={unit} />
        ) : (
          <LearningDirectory route={route} locale={locale} />
        ),
      ),
    );
  }
}
