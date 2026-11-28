import { useEffect, useRef, useState } from 'react';
import { withHistoryLock } from '../../historyLock';
import { canStoreAppliedSlides } from '../slideRecord';
import type { DecisionAnswer, DecisionQuestion } from './assessment';
import {
  answerServiceRetention,
  readServiceRetention,
  retentionAvailableAt,
  type ServiceRetentionRecord,
  serviceRetentionState,
  startServiceRetention,
} from './serviceRetention';

function read(key: string, questions: readonly DecisionQuestion[]) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? undefined : readServiceRetention(raw, questions);
  } catch {
    return undefined;
  }
}

function persist(key: string, record: ServiceRetentionRecord) {
  const value = JSON.stringify(record);
  localStorage.setItem(key, value);
  if (localStorage.getItem(key) !== value) throw new Error('The retention record did not persist.');
}

export function useServiceRetention(
  lessonStorageKey: string,
  questions: readonly DecisionQuestion[],
  initialComplete: boolean,
  accountId?: string,
) {
  const key = `${lessonStorageKey}.retention`;
  const allowed = questions.length > 0 && canStoreAppliedSlides(accountId);
  const mounted = useRef(false);
  const [record, setRecord] = useState(() => (allowed ? read(key, questions) : undefined));
  const [failed, setFailed] = useState(false);
  const [now, setNow] = useState(Date.now);
  const phase = serviceRetentionState(allowed ? record : undefined, now);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  useEffect(() => {
    if (!allowed || !initialComplete) return;
    let current = true;
    void withHistoryLock(() => {
      if (!current || !canStoreAppliedSlides(accountId)) return;
      const original = read(key, questions);
      const initial = original ?? startServiceRetention(Date.now());
      if (!original) persist(key, initial);
      setRecord(initial);
      setFailed(false);
    }).catch(() => {
      if (current) setFailed(true);
    });
    return () => {
      current = false;
    };
  }, [accountId, allowed, initialComplete, key, questions]);

  useEffect(() => {
    if (!allowed) return;
    const synchronize = (event: StorageEvent) => {
      if (event.key === key || event.key === null) setRecord(read(key, questions));
    };
    const refreshTime = () => setNow(Date.now());
    window.addEventListener('storage', synchronize);
    window.addEventListener('focus', refreshTime);
    return () => {
      window.removeEventListener('storage', synchronize);
      window.removeEventListener('focus', refreshTime);
    };
  }, [allowed, key, questions]);

  useEffect(() => {
    if (!record || (phase !== 'waiting' && phase !== 'waiting-to-retry')) return;
    const delay = Math.max(0, Date.parse(retentionAvailableAt(record)) - Date.now());
    const timer = window.setTimeout(() => setNow(Date.now()), Math.min(2_147_483_647, delay));
    return () => window.clearTimeout(timer);
  }, [phase, record]);

  async function submit(questionId: string, answer: DecisionAnswer) {
    if (!allowed) return false;
    try {
      return await withHistoryLock(() => {
        if (!mounted.current || !canStoreAppliedSlides(accountId)) return false;
        const current = read(key, questions);
        if (!current) return false;
        const submittedAt = Date.now();
        const next = answerServiceRetention(current, questions, questionId, answer, submittedAt);
        if (next !== current) persist(key, next);
        setRecord(next);
        setNow(submittedAt);
        setFailed(false);
        return true;
      });
    } catch {
      if (mounted.current) setFailed(true);
      return false;
    }
  }

  return { allowed, record, phase, failed, submit };
}
