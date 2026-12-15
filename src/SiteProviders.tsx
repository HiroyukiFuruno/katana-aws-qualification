import { type ReactNode, useState } from 'react';
import { AuthProvider } from './auth/AuthContext';
import { studyCourses } from './certifications';
import { PreferencesProvider } from './preferences';
import { loadHistoryQuestionIds } from './progress/historyScope';
import { ProgressProvider } from './progress/ProgressProvider';
import { qualificationLearningRoute } from './qualificationLearning/routes';
import { hasInteractiveMode, publicOverviewPages, routeAt } from './routes';
import { SitePreferencesProvider } from './sitePreferences/Provider';

export function routeNeedsMemberHistory(pathname: string, search = '') {
  const route = routeAt(pathname);
  if (!route) return false;
  if (route.page === 'dashboard' || route.page === 'dashboard/plan' || route.page === 'account/settings')
    return false;
  if (
    [
      'assessment',
      'study/questions',
      'study/exams',
      'privacy',
      'terms',
      'login',
      'auth/callback',
    ].includes(route.page)
  )
    return false;
  if (route.page === 'study/fundamentals' || route.page.startsWith('study/fundamentals/')) return false;
  if (route.page.startsWith('study/applied/') || qualificationLearningRoute(route.locale, route.page))
    return false;
  return !publicOverviewPages.has(route.page) || hasInteractiveMode(search);
}

export function SiteProviders({ children }: { children: ReactNode }) {
  // 基礎教材内の履歴遷移は取得範囲を変えない。演習へ進むリンクは別ページを開く。
  const [loadHistory] = useState(() => routeNeedsMemberHistory(location.pathname, location.search));
  const [historyCertificationId] = useState(() => {
    const route = routeAt(location.pathname);
    const [, courseId] = route?.page.split('/') ?? [];
    const course = courseId && studyCourses.find(({ id }) => id === courseId);
    return loadHistory &&
      course &&
      route?.page === `study/${course.id}` &&
      hasInteractiveMode(location.search)
      ? course.id
      : undefined;
  });
  const [historyQuestionIds] = useState(() => {
    return historyCertificationId ? () => loadHistoryQuestionIds(historyCertificationId) : undefined;
  });
  return (
    <AuthProvider>
      <SitePreferencesProvider>
        <PreferencesProvider>
          <ProgressProvider
            loadHistory={loadHistory}
            historyCertificationId={historyCertificationId}
            historyQuestionIds={historyQuestionIds}
          >
            {children}
          </ProgressProvider>
        </PreferencesProvider>
      </SitePreferencesProvider>
    </AuthProvider>
  );
}
