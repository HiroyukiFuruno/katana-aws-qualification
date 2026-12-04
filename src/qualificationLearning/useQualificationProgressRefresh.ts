import { useEffect, useRef } from 'react';
import type { QualificationRecord, QualificationRepository } from './qualificationProgressTypes';

export function shouldApplyQualificationRefresh(
  activeRun: number,
  receivedRun: number,
  canRefresh: () => boolean,
) {
  return activeRun === receivedRun && canRefresh();
}

export function shouldQueueQualificationRefresh(busy: boolean, canRefresh: boolean) {
  return busy && canRefresh;
}

export function shouldStartQualificationRefresh(loading: boolean, canRefresh: boolean) {
  return !loading && canRefresh;
}

export function shouldApplyQualificationRecordRefresh(
  activeRun: number,
  receivedRun: number,
  canRefresh: () => boolean,
  receivedRevision: number,
  currentRevision: number,
) {
  return (
    shouldApplyQualificationRefresh(activeRun, receivedRun, canRefresh) &&
    receivedRevision >= currentRevision
  );
}

export function shouldContinueQualificationRefresh(activeRun: number, currentRun: number) {
  return activeRun === currentRun;
}

export function useQualificationProgressRefresh(
  repository: QualificationRepository | null,
  canRefresh: () => boolean,
  active: { current: number },
  busy: { current: boolean },
  onLoaded: (record: QualificationRecord | undefined, run: number) => void,
) {
  const latest = useRef({ repository, canRefresh, onLoaded });
  const loading = useRef(false);
  const queued = useRef(false);
  latest.current = { repository, canRefresh, onLoaded };
  useEffect(() => {
    const refresh = () => {
      const source = latest.current;
      if (!source.repository || !shouldStartQualificationRefresh(loading.current, source.canRefresh()))
        return;
      if (shouldQueueQualificationRefresh(busy.current, source.canRefresh())) {
        queued.current = true;
        return;
      }
      const run = active.current;
      loading.current = true;
      void source.repository
        .load()
        .then((record) => {
          // 読み込み中に回答入力・保存が始まった場合、受信値で編集中の表示を上書きしない。
          if (shouldApplyQualificationRefresh(active.current, run, source.canRefresh))
            source.onLoaded(record, run);
        })
        .catch(() => undefined)
        .finally(() => {
          loading.current = false;
          if (!shouldContinueQualificationRefresh(active.current, run)) {
            queued.current = false;
            return;
          }
          if (queued.current) {
            queued.current = false;
            refresh();
          }
        });
    };
    const visible = () => {
      if (document.visibilityState !== 'hidden') refresh();
    };
    window.addEventListener('focus', refresh);
    document.addEventListener('visibilitychange', visible);
    return () => {
      window.removeEventListener('focus', refresh);
      document.removeEventListener('visibilitychange', visible);
    };
  }, [active, busy]);
}
