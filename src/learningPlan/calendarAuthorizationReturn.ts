import type { Locale } from '../locales';
import {
  clearCalendarAuthorizationCallback,
  hasCalendarAuthorizationCallback,
} from './calendarAuthorizationStorage';
import type { CalendarMode } from './calendarExport';

const key = 'kaq.calendar.authorization.return.v1';
const maxAgeMs = 15 * 60 * 1000;

export type CalendarAuthorizationReturn = {
  accountId: string;
  certificationId: string;
  revision: number;
  selected: string[];
  mode: CalendarMode;
  locale: Locale;
  provider: 'google' | 'outlook';
  savedAt: number;
};

export function rememberCalendarAuthorizationReturn(
  storage: Pick<Storage, 'setItem'>,
  value: Omit<CalendarAuthorizationReturn, 'savedAt'>,
) {
  storage.setItem(key, JSON.stringify({ ...value, savedAt: Date.now() }));
}

export function safeRememberCalendarAuthorizationReturn(
  storage: Pick<Storage, 'setItem'> | undefined,
  value: Omit<CalendarAuthorizationReturn, 'savedAt'>,
) {
  try {
    if (storage) rememberCalendarAuthorizationReturn(storage, value);
  } catch {
    // Storage availability must not prevent authorization.
  }
}

export function readCalendarAuthorizationReturn(
  storage: Pick<Storage, 'getItem' | 'removeItem'>,
  now = Date.now(),
): CalendarAuthorizationReturn | undefined {
  try {
    const raw = storage.getItem(key);
    if (!raw) return undefined;
    storage.removeItem(key);
    return parseCalendarAuthorizationReturn(raw, now);
  } catch {
    return undefined;
  }
}

export function peekCalendarAuthorizationReturn(
  storage: Pick<Storage, 'getItem'>,
  now = Date.now(),
): CalendarAuthorizationReturn | undefined {
  try {
    const raw = storage.getItem(key);
    return raw ? parseCalendarAuthorizationReturn(raw, now) : undefined;
  } catch {
    return undefined;
  }
}

export function discardCalendarAuthorizationReturn(storage: Pick<Storage, 'removeItem'>) {
  try {
    storage.removeItem(key);
  } catch {
    // Storage availability must not break the existing plan screen.
  }
  clearCalendarAuthorizationCallback(storage);
}

function parseCalendarAuthorizationReturn(
  raw: string,
  now: number,
): CalendarAuthorizationReturn | undefined {
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== 'object' || Array.isArray(value)) return undefined;
    const entry = value as Record<string, unknown>;
    if (
      typeof entry.accountId !== 'string' ||
      typeof entry.certificationId !== 'string' ||
      typeof entry.revision !== 'number' ||
      !Number.isSafeInteger(entry.revision) ||
      !Array.isArray(entry.selected) ||
      !entry.selected.every((id) => typeof id === 'string') ||
      !entry.mode ||
      typeof entry.mode !== 'object' ||
      ((entry.mode as { kind?: unknown }).kind !== 'all-day' &&
        (entry.mode as { kind?: unknown }).kind !== 'timed') ||
      ((entry.mode as { kind?: unknown }).kind === 'timed' &&
        (typeof (entry.mode as { time?: unknown }).time !== 'string' ||
          typeof (entry.mode as { timeZone?: unknown }).timeZone !== 'string')) ||
      typeof entry.locale !== 'string' ||
      (entry.provider !== 'google' && entry.provider !== 'outlook') ||
      typeof entry.savedAt !== 'number' ||
      !Number.isFinite(entry.savedAt) ||
      entry.savedAt > now ||
      now - entry.savedAt > maxAgeMs
    )
      return undefined;
    return value as CalendarAuthorizationReturn;
  } catch {
    return undefined;
  }
}

export function restoreCalendarAuthorizationReturn(
  storage: Pick<Storage, 'getItem' | 'removeItem'>,
  identity: Pick<CalendarAuthorizationReturn, 'accountId' | 'certificationId' | 'revision'>,
  itemIds: ReadonlySet<string>,
) {
  try {
    if (!hasCalendarAuthorizationCallback(storage)) return undefined;
    const value = readCalendarAuthorizationReturn(storage);
    if (
      !value ||
      value.accountId !== identity.accountId ||
      value.certificationId !== identity.certificationId ||
      value.revision !== identity.revision
    ) {
      clearCalendarAuthorizationCallback(storage);
      return undefined;
    }
    if (value.selected.some((id) => !itemIds.has(id))) {
      clearCalendarAuthorizationCallback(storage);
      return undefined;
    }
    const restored = { ...value, selected: value.selected };
    clearCalendarAuthorizationCallback(storage);
    return restored;
  } catch {
    return undefined;
  }
}
