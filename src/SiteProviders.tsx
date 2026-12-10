import { type ReactNode, useState } from 'react';
import { AuthProvider } from './auth/AuthContext';
import { PreferencesProvider } from './preferences';
import { ProgressProvider } from './progress/ProgressProvider';
import { hasInteractiveMode, publicOverviewPages, routeAt } from './routes';
import { SitePreferencesProvider } from './sitePreferences/Provider';

export function routeNeedsMemberHistory(pathname: string, search = '') {
  const route = routeAt(pathname);
  if (!route) return true;
  if (route.page === 'dashboard' || route.page === 'dashboard/plan' || route.page === 'account/settings')
    return false;
  if (route.page === 'study/fundamentals' || route.page.startsWith('study/fundamentals/')) return false;
  return !publicOverviewPages.has(route.page) || hasInteractiveMode(search);
}

export function SiteProviders({ children }: { children: ReactNode }) {
  // 基礎教材内の履歴遷移は取得範囲を変えない。演習へ進むリンクは別ページを開く。
  const [loadHistory] = useState(() => routeNeedsMemberHistory(location.pathname, location.search));
  return (
    <AuthProvider>
      <SitePreferencesProvider>
        <PreferencesProvider>
          <ProgressProvider loadHistory={loadHistory}>{children}</ProgressProvider>
        </PreferencesProvider>
      </SitePreferencesProvider>
    </AuthProvider>
  );
}
