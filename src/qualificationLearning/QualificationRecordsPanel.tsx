import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { useAccount } from '../auth/AuthContext';
import { downloadFile } from '../downloadFile';
import type { Locale } from '../locales';
import { usePreferences } from '../preferences';
import { useProgress } from '../progress/ProgressProvider';
import { MemberQualificationProgress } from './memberProgress';
import { QualificationImportItem } from './QualificationImportItem';
import { exportQualificationProgress } from './qualificationExport';
import { type QualificationTransferItem, qualificationTransferItems } from './qualificationTransferKeys';

export function QualificationRecordsPanel({ locale }: { locale: Locale }) {
  const { t } = usePreferences();
  const heading = useId();
  const { state } = useAccount();
  const progress = useProgress();
  const store = progress.store;
  const current = useRef(store);
  current.current = store;
  const accessRef = useRef(progress.migrationAccess);
  accessRef.current = progress.migrationAccess;
  const access = useCallback(() => accessRef.current(), []);
  const memberId = state.status === 'ready' ? state.account?.id : undefined;
  const [items, setItems] = useState<QualificationTransferItem[]>([]);
  const [invalid, setInvalid] = useState(false);
  const [exportStatus, setExportStatus] = useState<'idle' | 'working' | 'empty' | 'pending' | 'failed'>(
    'idle',
  );

  useEffect(() => {
    function refresh() {
      if (!memberId || progress.status !== 'ready') {
        setItems([]);
        setInvalid(false);
        return;
      }
      try {
        const result = qualificationTransferItems(localStorage, locale);
        setItems(result.items);
        setInvalid(result.invalid);
      } catch {
        setInvalid(true);
      }
    }
    refresh();
    window.addEventListener('focus', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('focus', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [memberId, locale, progress.status]);

  async function exportRecords() {
    if (!store) return setExportStatus('failed');
    const owner = store.getSnapshot().owner;
    const member = owner.kind === 'member' ? access() : null;
    const isCurrent = () => current.current === store && (!member || member.isCurrent());
    if (owner.kind === 'member' && !member) return setExportStatus('failed');
    setExportStatus('working');
    try {
      let expectedGeneration: number | undefined;
      if (member) {
        const repository = new MemberQualificationProgress({
          client: member.client,
          storage: localStorage,
          userId: member.owner.userId,
          isCurrent,
        });
        expectedGeneration = await repository.initialize();
        if ((await repository.pending()).length) {
          if (isCurrent()) setExportStatus('pending');
          return;
        }
      }
      const result = await exportQualificationProgress({
        owner: owner.kind,
        storage: localStorage,
        client: member?.client,
        expectedGeneration,
        isCurrent,
        resolveJapanese: () => undefined,
      });
      if (!isCurrent()) return;
      if (!result.count) return setExportStatus('empty');
      downloadFile(result.text, 'kaq-qualification-progress.jsonl', 'application/x-ndjson');
      setExportStatus('idle');
    } catch {
      if (isCurrent()) setExportStatus('failed');
    }
  }

  return (
    <section className="card layout-stack" aria-labelledby={heading}>
      <h2 id={heading}>{t('qualificationRecordsTitle')}</h2>
      <p>{t('qualificationExportDescription')}</p>
      <button
        type="button"
        disabled={!store || exportStatus === 'working'}
        onClick={() => void exportRecords()}
      >
        {t('export')}
      </button>
      {exportStatus === 'empty' && <p role="status">{t('qualificationExportEmpty')}</p>}
      {exportStatus === 'pending' && <p role="alert">{t('qualificationExportPending')}</p>}
      {exportStatus === 'failed' && <p role="alert">{t('qualificationExportFailed')}</p>}
      {invalid && <p role="alert">{t('progressMigrationFailed')}</p>}
      {memberId &&
        items.map((item) => (
          <QualificationImportItem
            key={`${memberId}:${item.courseId}:${item.unitId}`}
            item={item}
            access={access}
          />
        ))}
    </section>
  );
}
