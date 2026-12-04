import { useEffect, useState } from 'react';
import { usePreferences } from '../preferences';
import {
  markCalendarAuthorizationCallback,
  sessionStorageOrUndefined,
} from './calendarAuthorizationStorage';
import { calendarConnectionMessage, readCalendarCallbackOutcome } from './calendarConnectionOutcome';

export function CalendarAuthorizationNotice() {
  const { t } = usePreferences();
  const [outcome, setOutcome] = useState<ReturnType<typeof readCalendarCallbackOutcome>>();

  useEffect(() => {
    const status = readCalendarCallbackOutcome();
    if (!status) return;
    const storage = sessionStorageOrUndefined();
    if (storage) markCalendarAuthorizationCallback(storage);
    setOutcome(status);
    history.replaceState(history.state, '', location.pathname + location.search);
  }, []);

  return outcome ? (
    <div className="layout-stack">
      <p role={outcome.status === 'connected' ? 'status' : 'alert'}>
        {t(calendarConnectionMessage(outcome.status))}
      </p>
    </div>
  ) : null;
}
