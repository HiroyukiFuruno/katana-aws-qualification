import { useEffect, useRef, useState } from 'react';
import {
  discardCalendarAuthorizationReturn,
  peekCalendarAuthorizationReturn,
} from './calendarAuthorizationReturn';
import {
  calendarAuthorizationCallbackEvent,
  hasCalendarAuthorizationCallback,
  sessionStorageOrUndefined,
} from './calendarAuthorizationStorage';
import type { StudyPlanDraft } from './StudyPlanForm';
import type { SavedPlan } from './savedPlanCodec';
import { draftFromPlan } from './savedPlanDraft';

export function useRestoreSavedPlanCalendarReturn({
  accountId,
  busy,
  notice,
  plans,
  prepare,
}: {
  accountId?: string;
  busy: boolean;
  notice: string;
  plans: readonly SavedPlan[];
  prepare(next: StudyPlanDraft, saved: SavedPlan): Promise<boolean>;
}) {
  const restoredReturn = useRef<string | undefined>(undefined);
  const attemptedReturn = useRef<string | undefined>(undefined);
  const restoringReturn = useRef(false);
  const [callbackSignal, setCallbackSignal] = useState(0);
  const [planChanged, setPlanChanged] = useState(false);
  useEffect(() => {
    const handleCallback = () => setCallbackSignal((value) => value + 1);
    window.addEventListener(calendarAuthorizationCallbackEvent, handleCallback);
    return () => window.removeEventListener(calendarAuthorizationCallbackEvent, handleCallback);
  }, []);
  useEffect(() => {
    void callbackSignal;
    if (!accountId || notice !== 'ready' || busy) return;
    const storage = sessionStorageOrUndefined();
    if (!storage || !hasCalendarAuthorizationCallback(storage)) return;
    const pending = peekCalendarAuthorizationReturn(storage);
    if (!pending || pending.accountId !== accountId) {
      discardCalendarAuthorizationReturn(storage);
      return;
    }
    const saved = plans.find(
      (plan) =>
        plan.status === 'active' &&
        plan.certificationId === pending.certificationId &&
        plan.revision === pending.revision,
    );
    if (!saved) {
      discardCalendarAuthorizationReturn(storage);
      setPlanChanged(true);
      return;
    }
    const token = `${pending.accountId}:${pending.certificationId}:${pending.revision}:${pending.savedAt}`;
    if (restoredReturn.current === token || attemptedReturn.current === token || restoringReturn.current)
      return;
    attemptedReturn.current = token;
    restoringReturn.current = true;
    void prepare(draftFromPlan(saved), saved)
      .then((restored) => {
        if (restored) restoredReturn.current = token;
      })
      .finally(() => {
        restoringReturn.current = false;
      });
  }, [accountId, busy, callbackSignal, notice, plans, prepare]);
  return planChanged;
}
