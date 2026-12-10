import { lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { AnalyticsSettings } from './AnalyticsSettings';
import { useAcceptedMemberHomeRedirect } from './terms/useAcceptedMemberHomeRedirect';
import './applied/applied-case.css';
import { AnnouncementsPage } from './announcements/Announcements';
import { appliedArticleForSlides } from './applied/routes';
import { AccountPages } from './auth/AccountPages';
import { AccountPrivacy } from './auth/AccountPrivacy';
import { AuthCallback } from './auth/AuthCallback';
import { CertificationOverview } from './CertificationOverview';
import { CertificationPages } from './CertificationPages';
import { CookieConsent, useCookieConsent } from './CookieConsent';
import { CourseApp } from './CourseApp';
import { studyCourses } from './certifications';
import { lessonRouteAt } from './fundamentals/delivery/navigation';
import { useLessonLocation } from './fundamentals/delivery/useLessonLocation';
import { LessonExperience } from './fundamentals/learner/LessonExperience';
import { GlossaryPage } from './GlossaryPage';
import { localePath } from './locales';
import { usePreferences } from './preferences';
import { GuestStorageSettings, ProgressGate } from './progress/ProgressGate';
import { qualificationLearningRoute } from './qualificationLearning/routes';
import { Roadmap } from './Roadmap';
import { accountPages, hasInteractiveMode, publicOverviewPages, routeAt } from './routes';
import { SiteAdLayout } from './SiteAd';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';
import { Home, NotFound, StudyDirectory, StudyPaths } from './SitePages';
import { SiteProviders } from './SiteProviders';
import { SitePreferenceNotice } from './sitePreferences/Notice';
import { TermsEntry, TermsPage } from './terms/TermsEntry';
import { ContentProvider, useContent } from './useContent';
import { usePageTitle } from './usePageTitle';
import { useSiteAnalytics } from './useSiteAnalytics';
import './CertificationOverview.css';
import './style.css';

const AppliedPages = lazy(() => import('./applied/AppliedPages'));
const QualificationLearningScreen = lazy(() => import('./qualificationLearning/LearningScreen'));
const termsExempt = new Set(['terms', 'privacy', 'login', 'auth/callback']);

function App() {
  const { t, locale } = usePreferences();
  const { content } = useContent();
  const consent = useCookieConsent();
  const currentUrl = useLessonLocation();
  const route = routeAt(currentUrl.pathname);
  useAcceptedMemberHomeRedirect(route?.page ?? '', locale);
  const slideArticle = route ? appliedArticleForSlides(route.page) : undefined;
  const lesson = lessonRouteAt(currentUrl.pathname, currentUrl.search);
  useSiteAnalytics(currentUrl.pathname, consent.value === 'granted');
  usePageTitle(slideArticle ?? route?.page, locale, content.certifications, Boolean(lesson));
  if (!route) return <NotFound />;
  const qualificationLearning = qualificationLearningRoute(locale, route.page);
  const [section, courseId] = route.page.split('/');
  const selected = section === 'study' ? studyCourses.find((cert) => cert.id === courseId) : undefined;
  if (route.page === 'terms') {
    return (
      <>
        <TermsPage />
        <CookieConsent />
      </>
    );
  }
  if (slideArticle || qualificationLearning?.slides) {
    const requestedStep = currentUrl.searchParams.get('step') ?? undefined;
    return (
      <>
        <TermsEntry locale={locale}>
          <Suspense fallback={<main id="main" className="shell" />}>
            {slideArticle ? (
              <AppliedPages page={slideArticle} locale={locale} slides requestedStep={requestedStep} />
            ) : qualificationLearning ? (
              <QualificationLearningScreen
                route={qualificationLearning}
                locale={locale}
                requestedStep={requestedStep}
              />
            ) : null}
          </Suspense>
        </TermsEntry>
        <CookieConsent />
      </>
    );
  }
  if (section === 'study' && courseId === 'fundamentals') {
    const lessonContent = (
      <SiteAdLayout show={!lesson}>
        <LessonExperience />
      </SiteAdLayout>
    );
    return (
      <>
        {!lesson && <SiteHeader section={section} subpage={courseId} />}
        {!lesson && <SitePreferenceNotice />}
        {lessonContent}
        {!lesson && <SiteFooter />}
        <CookieConsent />
      </>
    );
  }

  const contentAds =
    ['', 'glossary'].includes(section) ||
    section === 'assessment' ||
    route.page === 'dashboard' ||
    route.page === 'account/settings' ||
    section === 'certifications' ||
    ['study', 'study/questions', 'study/exams'].includes(route.page);

  const needsTerms =
    hasInteractiveMode(currentUrl.search) ||
    (!termsExempt.has(route.page) && !publicOverviewPages.has(route.page));
  const screen = (
    <SiteAdLayout show={contentAds} viewKey={currentUrl.pathname}>
      {section === 'auth' ? (
        <AuthCallback />
      ) : accountPages.includes(route.page) ? (
        <AccountPages page={route.page} hash={currentUrl.hash} />
      ) : qualificationLearning ? (
        <Suspense fallback={<main id="main" className="shell" />}>
          <QualificationLearningScreen route={qualificationLearning} locale={locale} />
        </Suspense>
      ) : selected?.course && !currentUrl.searchParams.has('mode') ? (
        <CertificationPages id={courseId} />
      ) : selected?.course ? (
        <ProgressGate>
          <CourseApp
            key={selected.id}
            id={selected.id}
            name={content.certifications[selected.id]?.name ?? t('loadContentError')}
            course={selected.course}
          />
        </ProgressGate>
      ) : section === 'study' && courseId === 'applied' ? (
        <Suspense fallback={<main id="main" className="shell" />}>
          <AppliedPages page={route.page} locale={locale} interactive />
        </Suspense>
      ) : section === 'study' && (courseId === 'questions' || courseId === 'exams') ? (
        <StudyDirectory mode={courseId === 'exams' ? 'exam' : 'study'} />
      ) : section === 'study' ? (
        <StudyPaths />
      ) : route.page === 'certifications/overview' ? (
        <CertificationOverview />
      ) : section === 'certifications' ? (
        <CertificationPages id={courseId} />
      ) : section === 'announcements' ? (
        <AnnouncementsPage />
      ) : section === 'glossary' ? (
        <GlossaryPage />
      ) : section === 'privacy' ? (
        <main className="shell" id="main">
          <h1>{t('privacy')}</h1>
          <AnalyticsSettings />
          <GuestStorageSettings />
          <AccountPrivacy />
        </main>
      ) : section === 'assessment' ? (
        <ProgressGate>
          <Roadmap onStudy={(id) => location.assign(localePath(locale, `study/${id}`))} />
        </ProgressGate>
      ) : (
        <Home />
      )}
    </SiteAdLayout>
  );

  return (
    <>
      <SiteHeader section={section} subpage={courseId} />
      <SitePreferenceNotice />
      {needsTerms ? <TermsEntry locale={locale}>{screen}</TermsEntry> : screen}
      <SiteFooter />
      <CookieConsent />
    </>
  );
}

const root = document.getElementById('root');
if (!root) throw new Error('Application root missing');
createRoot(root).render(
  <SiteProviders>
    <ContentProvider>
      <App />
    </ContentProvider>
  </SiteProviders>,
);
