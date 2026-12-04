import { useId, useState } from 'react';
import { usePreferences } from '../preferences';
import { ProgressApiError } from '../progress/api';
import type { useProgress } from '../progress/ProgressProvider';
import { studyUnitLoader } from './loadStudyUnit';
import { paragraphManifestFor } from './qualificationPosition';
import { importGuestQualificationProgress } from './qualificationTransfer';
import type { QualificationTransferItem } from './qualificationTransferKeys';

type Access = NonNullable<ReturnType<ReturnType<typeof useProgress>['migrationAccess']>>;

export function QualificationImportItem({
  item,
  access,
}: {
  item: QualificationTransferItem;
  access: () => Access | null;
}) {
  const { t } = usePreferences();
  const heading = useId();
  const [status, setStatus] = useState<'idle' | 'saving' | 'success' | 'conflict' | 'failed'>('idle');
  async function transfer() {
    const member = access();
    const load = studyUnitLoader(item.courseId, 'ja', item.unitId);
    if (!member || !load) return setStatus('failed');
    setStatus('saving');
    try {
      const result = await importGuestQualificationProgress(
        {
          owner: member.owner,
          client: member.client,
          isCurrent: member.isCurrent,
          storage: localStorage,
          canonical: await load(),
          manifest: paragraphManifestFor(item.courseId, item.unitId),
        },
        item.courseId,
        item.unitId,
      );
      if (!member.isCurrent()) return;
      setStatus(result.status === 'imported' && result.removed ? 'success' : 'failed');
    } catch (error) {
      if (!member.isCurrent()) return;
      setStatus(error instanceof ProgressApiError && error.code === 'PT412' ? 'conflict' : 'failed');
    }
  }
  return (
    <section className="notice layout-stack" aria-labelledby={heading}>
      <h3 id={heading}>
        {t('progressMigrationTitle')} · {item.course} / {item.title}
      </h3>
      {status === 'success' ? (
        <p role="status">{t('qualificationImportSuccess')}</p>
      ) : (
        <>
          <p>{t('progressMigrationDescription', { count: 1 })}</p>
          {status === 'conflict' && <p role="alert">{t('qualificationImportConflict')}</p>}
          {status === 'failed' && <p role="alert">{t('progressMigrationFailed')}</p>}
          <button type="button" disabled={status === 'saving'} onClick={() => void transfer()}>
            {t(status === 'saving' ? 'progressAuthLoading' : 'progressMigrationStart')}
          </button>
        </>
      )}
    </section>
  );
}
