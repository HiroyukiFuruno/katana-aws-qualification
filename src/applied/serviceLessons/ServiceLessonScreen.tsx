import { useEffect, useState } from 'react';
import { type Locale, localePath } from '../../locales';
import { usePreferences } from '../../preferences';
import { appliedIndexPage } from '../routes';
import { appliedSlideCopy } from '../slideContent';
import type { appliedServiceLesson } from './routes';
import { ServiceLessonArticle } from './ServiceLessonArticle';
import { ServiceLessonSlides } from './ServiceLessonSlides';
import type { ServiceLesson } from './types';

const lessons = import.meta.glob<ServiceLesson>('./content/*/*.json', { import: 'default' });

type Entry = NonNullable<ReturnType<typeof appliedServiceLesson>>;
type State = { kind: 'loading' | 'failed' } | { kind: 'ready'; lesson: ServiceLesson };

export default function ServiceLessonScreen({
  entry,
  locale,
  requestedStep,
}: {
  entry: Entry;
  locale: Locale;
  requestedStep?: string;
}) {
  const { t } = usePreferences();
  const [state, setState] = useState<State>({ kind: 'loading' });
  const path = `./content/${entry.id}/${locale}.json`;

  useEffect(() => {
    let active = true;
    const load = lessons[path];
    if (!load) throw new Error(`Published applied service lesson is missing: ${path}`);
    void load().then(
      (lesson) => {
        if (active) setState({ kind: 'ready', lesson });
      },
      () => {
        if (active) setState({ kind: 'failed' });
      },
    );
    return () => {
      active = false;
    };
  }, [path]);

  if (state.kind === 'ready') {
    return entry.slides ? (
      <ServiceLessonSlides
        lesson={state.lesson}
        locale={locale}
        articleHref={entry.href}
        requestedStep={requestedStep}
      />
    ) : (
      <ServiceLessonArticle lesson={state.lesson} locale={locale} articleHref={entry.href} />
    );
  }

  return (
    <main className="shell qualification-lesson" id="main">
      <h1>{entry.title}</h1>
      {state.kind === 'loading' ? (
        <p role="status">{t('fundamentalsLoading')}</p>
      ) : (
        <div className="notice">
          <p role="alert">{t('loadContentError')}</p>
          <div className="qualification-error-actions">
            <button type="button" onClick={() => location.reload()}>
              {t('fundamentalsReload')}
            </button>
            <a href={localePath(locale, appliedIndexPage)}>{appliedSlideCopy(locale).contents}</a>
          </div>
        </div>
      )}
    </main>
  );
}
