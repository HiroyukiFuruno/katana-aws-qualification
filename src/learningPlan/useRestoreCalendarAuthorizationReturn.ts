import { useEffect } from 'react';
import {
  discardCalendarAuthorizationReturn,
  peekCalendarAuthorizationReturn,
  restoreCalendarAuthorizationReturn,
} from './calendarAuthorizationReturn';
import {
  hasCalendarAuthorizationCallback,
  sessionStorageOrUndefined,
} from './calendarAuthorizationStorage';
import type { CalendarDestination } from './connectedCalendarClient';

export function useRestoreCalendarAuthorizationReturn({
  accountId,
  certificationId,
  revision,
  items,
  setSelected,
  setTimed,
  setTime,
  setTimeZone,
  setOpened,
  onInvalid,
  onRestored,
}: {
  accountId: string;
  certificationId: string;
  revision: number;
  items: readonly { id: string }[];
  setSelected(value: ReadonlySet<string>): void;
  setTimed(value: boolean): void;
  setTime(value: string): void;
  setTimeZone(value: string): void;
  setOpened(value: boolean): void;
  onInvalid?(): void;
  onRestored?(provider: CalendarDestination): void;
}) {
  useEffect(() => {
    const storage = sessionStorageOrUndefined();
    if (!storage || !hasCalendarAuthorizationCallback(storage)) return;
    const pending = peekCalendarAuthorizationReturn(storage);
    if (pending?.selected.some((id) => !items.some((item) => item.id === id))) {
      discardCalendarAuthorizationReturn(storage);
      onInvalid?.();
      return;
    }
    const restored = restoreCalendarAuthorizationReturn(
      storage,
      { accountId, certificationId, revision },
      new Set(items.map(({ id }) => id)),
    );
    if (!restored) return;
    onRestored?.(restored.provider);
    setSelected(new Set(restored.selected));
    setOpened(true);
    if (restored.mode.kind === 'timed') {
      setTimed(true);
      setTime(restored.mode.time);
      setTimeZone(restored.mode.timeZone);
    } else setTimed(false);
  }, [
    accountId,
    certificationId,
    items,
    revision,
    setSelected,
    setTimed,
    setTime,
    setTimeZone,
    setOpened,
    onInvalid,
    onRestored,
  ]);
}
