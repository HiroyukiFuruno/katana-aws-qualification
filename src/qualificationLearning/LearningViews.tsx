import { termAnchor } from '../glossaryAnchor';
import { type Locale, localePath } from '../locales.ts';
import { messages } from '../messages.ts';
import studyCopy from './copy.json' with { type: 'json' };
import {
  qualificationExamHref,
  type qualificationLearningRoute,
  qualificationPrerequisitePath,
  qualificationSlideHref,
  qualificationUnitHref,
} from './routes';
import { StudyCheckpointForm } from './StudyCheckpoint';
import { StudySectionMaterial } from './StudySectionMaterial';
import type { StudyUnit } from './types';

export type LearningRoute = NonNullable<ReturnType<typeof qualificationLearningRoute>>;

function ExamLink({ courseId, locale }: { courseId: string; locale: Locale }) {
  return <a href={qualificationExamHref(locale, courseId)}>{messages[locale].exam}</a>;
}

export function LearningDirectory({ route, locale }: { route: LearningRoute; locale: Locale }) {
  return (
    <main className="shell qualification-lesson" id="main">
      <h1>{route.course.title}</h1>
      <p>{route.course.description}</p>
      {route.course.examStatus && <p className="notice">{route.course.examStatus}</p>}
      <div className="entry-grid study-paths">
        {Object.entries(route.course.units).map(([id, unit]) => (
          <section key={id} className="entry-card qualification-entry">
            <h2>
              <a href={qualificationSlideHref(locale, route.courseId, id)}>{unit.title}</a>
            </h2>
            <p>{unit.objective}</p>
            <a
              href={qualificationUnitHref(locale, route.courseId, id)}
              aria-label={`${studyCopy[locale].article} | ${unit.title}`}
            >
              {studyCopy[locale].article}
            </a>
          </section>
        ))}
      </div>
      <ExamLink courseId={route.courseId} locale={locale} />
    </main>
  );
}

export function LearningArticle({
  route,
  unit,
  locale,
  interactive = false,
}: {
  route: LearningRoute;
  unit: StudyUnit;
  locale: Locale;
  interactive?: boolean;
}) {
  const copy = studyCopy[locale];
  const unitIds = Object.keys(route.course.units);
  const nextUnitId = unitIds[unitIds.indexOf(unit.id) + 1];
  return (
    <main className="shell qualification-lesson" id="main">
      <article>
        <header>
          <a href={localePath(locale, route.page)}>{copy.back}</a>
          <h1>{unit.title}</h1>
          <p>{unit.objective}</p>
          <a className="entry-action" href={qualificationSlideHref(locale, route.courseId, unit.id)}>
            {copy.startSlides}
          </a>
        </header>
        {unit.sections.map((section) => (
          <section key={section.id} aria-labelledby={section.id}>
            <h2 id={section.id}>{section.title}</h2>
            <StudySectionMaterial
              locale={locale}
              courseId={route.courseId}
              unitId={unit.id}
              section={section}
            />
          </section>
        ))}
        <section aria-labelledby="qualification-checkpoint-title">
          <h2 id="qualification-checkpoint-title">{copy.checkpoints}</h2>
          {interactive ? (
            unit.checkpoints.map((question) => (
              <StudyCheckpointForm key={question.id} question={question} />
            ))
          ) : (
            <ol>
              {unit.checkpoints.map(({ id, prompt }) => (
                <li key={id}>{prompt}</li>
              ))}
            </ol>
          )}
        </section>
        <UnitGlossary locale={locale} unit={unit} />
        <nav aria-label={unit.title} className="qualification-related">
          {unit.prerequisites.map((prerequisite) => {
            const href = qualificationPrerequisitePath(locale, prerequisite);
            return (
              <a key={href} href={href}>
                {prerequisite.title}
              </a>
            );
          })}
          {nextUnitId ? (
            <a href={qualificationUnitHref(locale, route.courseId, nextUnitId)}>
              {route.course.units[nextUnitId].title}
            </a>
          ) : (
            <ExamLink courseId={route.courseId} locale={locale} />
          )}
        </nav>
      </article>
    </main>
  );
}

export function UnitGlossary({ locale, unit }: { locale: Locale; unit: StudyUnit }) {
  return (
    <details className="qualification-glossary">
      <summary>{messages[locale].glossary}</summary>
      <ul>
        {unit.glossaryTerms.map((term) => (
          <li key={term}>
            <a href={`${localePath(locale, 'glossary')}#${termAnchor(term)}`}>{term}</a>
          </li>
        ))}
      </ul>
    </details>
  );
}
