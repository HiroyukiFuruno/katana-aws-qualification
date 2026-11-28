import { GlossaryLinks } from '../../GlossaryLinks';
import { type Locale, localePath } from '../../locales';
import { messages } from '../../messages';
import studyCopy from '../../qualificationLearning/copy.json' with { type: 'json' };
import { AppliedArticleHeader } from '../AppliedCaseArticle';
import { appliedIndexPage, appliedSlideHref } from '../routes';
import { appliedSlideCopy } from '../slideContent';
import copy from './copy.json' with { type: 'json' };
import { ServiceLessonReading } from './ServiceLessonReading';
import type { ServiceLesson } from './types';

export function ServiceLessonArticle({
  locale,
  lesson,
  articleHref,
}: {
  locale: Locale;
  lesson: ServiceLesson;
  articleHref: string;
}) {
  const labels = copy[locale];
  return (
    <main id="main" className="shell applied-case">
      <article className="applied-case-article">
        <AppliedArticleHeader
          title={lesson.title}
          intro={lesson.objective}
          back={{ href: localePath(locale, appliedIndexPage), label: appliedSlideCopy(locale).contents }}
          slides={{ href: appliedSlideHref(articleHref), label: appliedSlideCopy(locale).open }}
          sections={lesson.sections}
        />
        {lesson.sections.map((section) => (
          <section key={section.id} className="applied-case-section" aria-labelledby={section.id}>
            <h2 id={section.id}>{section.title}</h2>
            <ServiceLessonReading
              lessonId={lesson.id}
              locale={locale}
              section={section}
              sourceLabel={studyCopy[locale].sources}
            />
          </section>
        ))}
        <section className="applied-case-section" aria-labelledby="service-lesson-skills">
          <h2 id="service-lesson-skills">{labels.skills}</h2>
          <ul>
            {lesson.skills.map(({ id, outcome }) => (
              <li key={id}>{outcome}</li>
            ))}
          </ul>
          {lesson.examAlignment.length > 0 && (
            <ul>
              {lesson.examAlignment.map((item) => (
                <li key={`${item.certificationId}/${item.skillId}`}>
                  <a href={item.guideUrl} hrefLang="ja">
                    {item.certificationId.toUpperCase()} · {item.domain} · {item.skillId}
                  </a>
                  <p>{item.reason}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
        <nav className="qualification-related" aria-label={lesson.title}>
          {lesson.prerequisites.map(({ slug, title }) => (
            <a key={slug} href={localePath(locale, `study/fundamentals/${slug}`)}>
              {title}
            </a>
          ))}
        </nav>
        {lesson.relatedCases.length > 0 && (
          <nav className="applied-case-section" aria-labelledby="related-practice-cases">
            <h2 id="related-practice-cases">{messages[locale].appliedRelatedPractice}</h2>
            <ul className="applied-case-sections">
              {lesson.relatedCases.map(({ id, title }) => (
                <li key={id}>
                  <a href={localePath(locale, `${appliedIndexPage}/${id}`)}>{title}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <GlossaryLinks locale={locale} terms={lesson.glossaryTerms} />
      </article>
    </main>
  );
}
