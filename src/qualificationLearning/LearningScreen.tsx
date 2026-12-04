import { useEffect, useState } from 'react';
import { useAccount } from '../auth/AuthContext';
import { type Locale, localePath } from '../locales';
import { messages } from '../messages';
import studyCopy from './copy.json' with { type: 'json' };
import { LearningArticle, LearningDirectory, type LearningRoute } from './LearningViews';
import { studyUnitLoader } from './loadStudyUnit';
import { QualificationLessonSlides } from './QualificationLessonSlides';
import { QualificationRecordsPanel } from './QualificationRecordsPanel';
import type { StudyUnit } from './types';

type ScreenProps = { route: LearningRoute; locale: Locale; requestedStep?: string };

type View = { mode: 'loading' | 'failed' } | { mode: 'ready'; unit: StudyUnit; canonical: StudyUnit };

function UnitScreen({ route, locale, requestedStep }: ScreenProps) {
  const { state: auth } = useAccount();
  const [view, setView] = useState<View>({ mode: 'loading' });
  const copy = messages[locale];
  const path = `./content/${route.courseId}/${locale}/${route.unitId}.json`;

  useEffect(() => {
    let active = true;
    const load = studyUnitLoader(route.courseId, locale, route.unitId ?? '');
    if (!load) throw new Error(`Published qualification unit is missing: ${path}`);
    const canonicalLoad =
      locale === 'ja' || !route.slides
        ? load
        : studyUnitLoader(route.courseId, 'ja', route.unitId ?? '');
    if (!canonicalLoad) throw new Error(`Published Japanese qualification unit is missing: ${path}`);
    const localized = load();
    void Promise.all([localized, canonicalLoad === load ? localized : canonicalLoad()]).then(
      ([unit, canonical]) => {
        if (active) setView({ mode: 'ready', unit, canonical });
      },
      () => {
        if (active) setView({ mode: 'failed' });
      },
    );
    return () => {
      active = false;
    };
  }, [path, route.courseId, locale, route.unitId, route.slides]);

  if (view.mode === 'ready') {
    return route.slides ? (
      <QualificationLessonSlides
        key={auth.status === 'ready' ? (auth.account?.id ?? 'guest') : auth.status}
        route={route}
        unit={view.unit}
        canonical={view.canonical}
        locale={locale}
        requestedStep={requestedStep}
      />
    ) : (
      <LearningArticle route={route} unit={view.unit} locale={locale} interactive />
    );
  }
  return (
    <main className="shell qualification-lesson" id="main">
      <h1>{route.title}</h1>
      {view.mode === 'loading' ? (
        <p role="status">{copy.fundamentalsLoading}</p>
      ) : (
        <div className="notice">
          <p role="alert">{copy.loadContentError}</p>
          <div className="qualification-error-actions">
            <button type="button" onClick={() => location.reload()}>
              {copy.fundamentalsReload}
            </button>
            <a href={localePath(locale, route.page)}>{studyCopy[locale].back}</a>
          </div>
        </div>
      )}
    </main>
  );
}

export default function LearningScreen({ route, locale, requestedStep }: ScreenProps) {
  if (!route.unitId)
    return (
      <LearningDirectory route={route} locale={locale}>
        <QualificationRecordsPanel locale={locale} />
      </LearningDirectory>
    );
  return (
    <UnitScreen
      key={`${locale}/${route.courseId}/${route.unitId}`}
      route={route}
      locale={locale}
      requestedStep={requestedStep}
    />
  );
}
