import { useEffect, useState } from 'react';
import { usePreferences } from '../../preferences';
import type { DeliveryIndexAsset } from '../delivery/artifactTypes';
import { lessonPath } from '../delivery/navigation';
import { navigateLesson } from '../delivery/useLessonLocation';
import type { ArchivedLessonRecord } from '../state/archivedRecords';
import { isLessonConflict } from '../state/isLessonConflict';
import type { LessonServices } from '../state/services';

type ArchivedRecordView = {
  currentUnit?: DeliveryIndexAsset['units'][number];
  resumeAvailable: boolean;
  record: ArchivedLessonRecord;
};

export function LessonArchivedRecords({
  services,
  index,
  records: archived,
  onRefresh,
}: {
  services: LessonServices;
  index: DeliveryIndexAsset;
  records: ArchivedLessonRecord[] | undefined;
  onRefresh: () => void;
}) {
  const { t, locale } = usePreferences();
  const [loaded, setLoaded] = useState<{
    source: ArchivedLessonRecord[];
    records: ArchivedRecordView[];
  }>();
  const [sync, setSync] = useState<{
    services: LessonServices;
    key: string;
    state: 'saving' | 'failed' | 'conflict';
  }>();
  useEffect(() => {
    if (!archived) return;
    let current = true;
    const currentUnits = new Map(index.units.map((unit) => [unit.unitId, unit]));
    const views = archived.map(async (record) => {
      const currentUnit = currentUnits.get(record.unit.unitId);
      try {
        await services.assets.unit(record.unit.unitId, record.unit.contentVersion, locale);
        return { record, currentUnit, resumeAvailable: true };
      } catch {
        return { record, currentUnit, resumeAvailable: false };
      }
    });
    void Promise.all(views).then((records) => {
      if (current) setLoaded({ source: archived, records });
    });
    return () => {
      current = false;
    };
  }, [services, locale, index, archived]);
  if (!archived)
    return (
      <section className="shell notice" aria-label={t('fundamentalsArchivedTitle')}>
        <p role="alert">{t('fundamentalsHistoryUnavailable')}</p>
        <button type="button" onClick={onRefresh}>
          {t('fundamentalsReload')}
        </button>
      </section>
    );
  const records = loaded?.source === archived ? loaded.records : [];
  if (!records.length) return null;
  return (
    <details className="shell card lesson-archived-records">
      <summary>
        {t('fundamentalsArchivedTitle')} · {records.length}
      </summary>
      <p>{t('fundamentalsArchivedDescription')}</p>
      <ul>
        {records.map(({ record: { unit, summary, pending }, currentUnit, resumeAvailable }) => {
          const key = `${unit.unitId}:${unit.contentVersion}`;
          const state = sync?.services === services && sync.key === key ? sync.state : undefined;
          const conflict = state === 'conflict';
          const href = resumeAvailable
            ? lessonPath({
                locale,
                unitId: currentUnit?.unitId ?? unit.unitId,
                stage: 'resume',
                contentVersion: unit.contentVersion,
              })
            : undefined;
          return (
            <li key={key}>
              <strong>{unit.title}</strong>
              {pending && (
                <>
                  <p role="status">{t('fundamentalsArchivedPending')}</p>
                  {(state === 'failed' || conflict) && (
                    <p role="alert">
                      {t(conflict ? 'progressStorageConflictDescription' : 'studySaveFailed')}
                    </p>
                  )}
                  <button
                    type="button"
                    disabled={sync?.services === services && sync.state === 'saving'}
                    onClick={() => {
                      setSync({ services, key, state: 'saving' });
                      const update = conflict
                        ? services.reloadArchivedRecord(unit)
                        : services.retryArchivedRecord(unit);
                      void update.then(
                        () => {
                          setSync(undefined);
                          onRefresh();
                        },
                        (error: unknown) =>
                          setSync({
                            services,
                            key,
                            state: isLessonConflict(error) ? 'conflict' : 'failed',
                          }),
                      );
                    }}
                  >
                    {t(conflict ? 'examReloadSaved' : 'lessonRetry')}
                  </button>
                </>
              )}
              {summary.passedAt && <p>{t('lessonPassed')}</p>}
              {summary.latestScore !== null && (
                <p>
                  {t('fundamentalsScore')}: {summary.latestScore} / 12
                  {summary.requiredScore !== null &&
                    ` (${summary.requiredScore} ${t('fundamentalsResultRequired')})`}
                </p>
              )}
              <p>
                {t('fundamentalsSteps')}: {summary.completedSlides} / {summary.totalSlides}
              </p>
              <p>
                {t('fundamentalsCheckpoints')}: {summary.completedCheckpoints} /{' '}
                {summary.totalCheckpoints}
              </p>
              {summary.activeFinalSessionId && <p>{t('fundamentalsTakingFinal')}</p>}
              {!resumeAvailable && <p role="status">{t('fundamentalsArchivedUnavailable')}</p>}
              {href && (
                <a
                  href={href}
                  onClick={(event) => {
                    if (
                      event.button !== 0 ||
                      event.metaKey ||
                      event.ctrlKey ||
                      event.shiftKey ||
                      event.altKey
                    )
                      return;
                    event.preventDefault();
                    navigateLesson(href);
                  }}
                >
                  {t('fundamentalsResume')}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </details>
  );
}
