import { authStorageKey } from '../auth/client';
import type { SitePreferences } from './repository';

export const guestLocaleKey = 'katana-site-locale';
export const guestThemeKey = 'katana-site-theme';

export { readPreference as readGuestPreference, writePreference as writeGuestPreference };

export function readMemberTheme(owner: string): SitePreferences['theme'] {
  const theme = readPreference(`${guestThemeKey}:${owner}`);
  return theme === 'light' || theme === 'dark' ? theme : null;
}

export function readPendingTheme(guestTheme: SitePreferences['theme']): SitePreferences['theme'] {
  try {
    // 認証の途中では、前の画面の配色より新しいセッションの端末キャッシュを優先する。
    const session = JSON.parse(readPreference(authStorageKey) ?? 'null') as {
      user?: { id?: unknown };
    } | null;
    const owner = session?.user?.id;
    if (typeof owner === 'string' && owner) return readMemberTheme(owner);
  } catch {
    // 壊れたセッションからは所有者を特定できない。
  }
  return guestTheme;
}

export function cacheMemberTheme(owner: string, theme: SitePreferences['theme']) {
  writePreference(`${guestThemeKey}:${owner}`, theme);
}

function readPreference(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writePreference(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    // 端末への保存が拒否されても、現在の画面には選択を適用する。
  }
}
