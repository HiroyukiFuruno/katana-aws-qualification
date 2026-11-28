import { useState } from 'react';
import { useAccount } from '../auth/AuthContext.tsx';
import { type Locale, localePath } from '../locales';
import { messages } from '../messages';
import studyCopy from '../qualificationLearning/copy.json' with { type: 'json' };
import { appliedContentFor } from './cases.ts';
import { appliedCases, appliedDirectory, appliedSlideHref } from './routes.ts';
import { appliedSearchCopy, appliedServiceGroups, appliedServiceId } from './serviceCatalog';
import { appliedServiceLessons } from './serviceLessons/routes.ts';
import { appliedReflection, appliedSlideCopy } from './slideContent.ts';
import { appliedSlideKey, canStoreAppliedSlides, readAppliedSlide } from './slideRecord.ts';

const products = [...new Set(appliedServiceGroups.flatMap((group) => group.products))];

export function AppliedDirectoryPage({ locale, interactive }: { locale: Locale; interactive: boolean }) {
  const directory = appliedDirectory(locale);
  const filter = appliedSearchCopy(locale);
  const [selected, setSelected] = useState<string | undefined>();
  const groups = selected
    ? appliedServiceGroups.filter(({ products }) => products.includes(selected))
    : appliedServiceGroups;
  const cases = new Map(appliedCases(locale).map((entry) => [entry.id, entry]));
  const entries = appliedServiceLessons(locale);
  const services = products.filter((product) =>
    entries.some((lesson) => lesson.serviceId === appliedServiceId(product)),
  );
  const lessons = selected
    ? entries.filter((lesson) => lesson.serviceId === appliedServiceId(selected))
    : entries;
  const copy = messages[locale];
  return (
    <main id="main" className="shell applied-case">
      <h1>{directory.title}</h1>
      <p>{directory.description}</p>
      <section className="applied-case-section" aria-labelledby="applied-services">
        <h2 id="applied-services">{filter.heading}</h2>
        <div className="applied-services">
          <button type="button" aria-pressed={!selected} onClick={() => setSelected(undefined)}>
            {filter.all}
          </button>
          {services.map((service) => (
            <button
              key={service}
              type="button"
              translate="no"
              aria-pressed={selected === service}
              onClick={() => setSelected(service)}
            >
              {service}
            </button>
          ))}
        </div>
        {lessons.length > 0 && (
          <div className="entry-grid study-paths">
            {lessons.map((lesson) => (
              <section className="entry-card qualification-entry" key={lesson.id}>
                <h3>
                  <a href={appliedSlideHref(lesson.href)}>{lesson.title}</a>
                </h3>
                <p>{lesson.objective}</p>
                <a href={lesson.href}>{studyCopy[locale].article}</a>
              </section>
            ))}
          </div>
        )}
      </section>
      <section className="applied-case-section" aria-labelledby="applied-practice">
        <h2 id="applied-practice">{copy.appliedPracticeTitle}</h2>
        <p>{copy.appliedPracticeIntro}</p>
        <div className="entry-grid study-paths">
          {groups.map((group) => {
            const entry = cases.get(group.caseId);
            if (!entry) throw new Error(`Missing applied practice example: ${group.caseId}`);
            const href = localePath(locale, entry.page);
            return (
              <article className="entry-card" key={entry.id}>
                <h3>
                  <a href={href}>{entry.title}</a>
                </h3>
                <p>{entry.description}</p>
                <p translate="no">{group.products.join(' · ')}</p>
                {interactive ? (
                  <ResumableSlideLink locale={locale} caseId={entry.id} href={appliedSlideHref(href)} />
                ) : (
                  <a href={appliedSlideHref(href)}>{appliedSlideCopy(locale).open}</a>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}

function ResumableSlideLink({ locale, caseId, href }: { locale: Locale; caseId: string; href: string }) {
  const { state } = useAccount();
  const copy = appliedSlideCopy(locale);
  const lesson = appliedContentFor(locale, caseId);
  const steps = lesson.sections.map(({ id }) => id);
  const reflection = lesson.sections.find((section) => appliedReflection(caseId, section))?.id;
  const accountId = state.account?.id;
  const canRead =
    (state.status === 'ready' || state.status === 'unavailable') && canStoreAppliedSlides(accountId);
  const saved = readAppliedSlide(appliedSlideKey(caseId, accountId), steps, reflection, canRead);
  return <a href={href}>{saved.stepId !== steps[0] || saved.reflection ? copy.resume : copy.open}</a>;
}
