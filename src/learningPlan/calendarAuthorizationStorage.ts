const callbackKey = 'kaq.calendar.authorization.callback.v1';
export const calendarAuthorizationCallbackEvent = 'kaq.calendar.authorization.callback';

export function sessionStorageOrUndefined(): Storage | undefined {
  try {
    return sessionStorage;
  } catch {
    return undefined;
  }
}

export function markCalendarAuthorizationCallback(storage: Pick<Storage, 'setItem'>) {
  try {
    storage.setItem(callbackKey, String(Date.now()));
    window.dispatchEvent(new Event(calendarAuthorizationCallbackEvent));
  } catch {}
}

export function hasCalendarAuthorizationCallback(storage: Pick<Storage, 'getItem'>) {
  try {
    return Boolean(storage.getItem(callbackKey));
  } catch {
    return false;
  }
}

export function clearCalendarAuthorizationCallback(storage: Pick<Storage, 'removeItem'>) {
  try {
    storage.removeItem(callbackKey);
  } catch {}
}
