import { useEffect, useState } from 'react';
import { usePreferences } from '../preferences';
import type { DomainEvidence } from './examEvidence';
import { loadExamDomainEvidence } from './loadExamEvidence';

type Result = { kind: 'failed' } | { kind: 'ready'; evidence: DomainEvidence };

export function StudyPlanDomainEvidence({
  certificationId,
  domain,
  showDate,
}: {
  certificationId: string;
  domain: { id: string; titleJa: string; weight: number };
  showDate(value: string): string;
}) {
  const { locale, t } = usePreferences();
  const [open, setOpen] = useState(false);
  const [retry, setRetry] = useState(0);
  const [response, setResponse] = useState<{ key: string; result: Result }>();
  const requestKey = `${certificationId}/${domain.id}/${locale}/${retry}`;
  const result = response?.key === requestKey ? response.result : undefined;
  const percent = new Intl.NumberFormat(locale, { style: 'percent' });
  const title = locale === 'ja' ? domain.titleJa : t('learningPlanDomain', { id: domain.id });

  useEffect(() => {
    if (!open || result) return;
    let active = true;
    void loadExamDomainEvidence(locale, certificationId, domain.id).then(
      (evidence) => {
        if (active) setResponse({ key: requestKey, result: { kind: 'ready', evidence } });
      },
      () => {
        if (active) setResponse({ key: requestKey, result: { kind: 'failed' } });
      },
    );
    return () => {
      active = false;
    };
  }, [open, result, requestKey, locale, certificationId, domain.id]);

  return (
    <li className="plan-evidence-domain">
      <details onToggle={(event) => setOpen(event.currentTarget.open)}>
        <summary>
          {title} · {percent.format(domain.weight / 100)}
        </summary>
        {open && !result && <p role="status">{t('learningPlanEvidenceLoading')}</p>}
        {result?.kind === 'failed' && (
          <div className="plan-evidence-retry">
            <p role="alert">{t('learningPlanEvidenceLoadFailed')}</p>
            <button type="button" onClick={() => setRetry((previous) => previous + 1)}>
              {t('progressRetry')}
            </button>
          </div>
        )}
        {result?.kind === 'ready' && <DomainDetails evidence={result.evidence} showDate={showDate} />}
      </details>
    </li>
  );
}

function DomainDetails({
  evidence: { candidateUnits, verifiedSkills },
  showDate,
}: {
  evidence: DomainEvidence;
  showDate(value: string): string;
}) {
  const { t } = usePreferences();
  if (!verifiedSkills.length && !candidateUnits.length)
    return <p>{t('learningPlanEvidenceUnrouted')}</p>;
  return (
    <>
      {verifiedSkills.length > 0 && (
        <div className="plan-evidence-group" data-evidence="verified">
          <strong>{t('learningPlanEvidenceVerified')}</strong>
          <p>{t('learningPlanEvidencePartial')}</p>
          <ul>
            {verifiedSkills.map((skill) => (
              <li key={`${skill.lessonId}/${skill.skillId}`}>
                <a href={skill.lessonHref}>{skill.lessonTitle}</a>
                <p>{skill.reason}</p>
                <p>
                  <a href={skill.guideUrl} hrefLang="ja">
                    {t('learningPlanEvidenceSkill', { id: skill.skillId })}
                  </a>{' '}
                  {t('learningPlanVerified', { date: showDate(skill.verifiedOn) })}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}
      {candidateUnits.length > 0 && (
        <div className="plan-evidence-group" data-evidence="candidate">
          <strong>{t('learningPlanEvidenceCandidate')}</strong>
          <ul>
            {candidateUnits.map(({ id, title, href }) => (
              <li key={id}>
                <a href={href}>{title}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
