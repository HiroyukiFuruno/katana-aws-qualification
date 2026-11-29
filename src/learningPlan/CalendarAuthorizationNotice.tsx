import { useEffect, useState } from 'react';
import { usePreferences } from '../preferences';
import { calendarConnectionMessage, readCalendarCallbackOutcome } from './calendarConnectionOutcome';

export function CalendarAuthorizationNotice() {
  const { t } = usePreferences();
  const [outcome, setOutcome] = useState<string>();

  useEffect(() => {
    const status = readCalendarCallbackOutcome();
    if (!status) return;
    setOutcome(status);
    history.replaceState(history.state, '', location.pathname + location.search);
  }, []);

  return outcome ? (
    <p role={outcome === 'connected' ? 'status' : 'alert'}>{t(calendarConnectionMessage(outcome))}</p>
  ) : null;
}
