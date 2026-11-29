import { useState } from 'react';
import { usePreferences } from '../preferences';
import type { DomainEvidence } from './examEvidence';
import { loadExamDomainEvidence } from './loadExamEvidence';

type Result = { kind: 'idle' | 'loading' | 'failed' } | { kind: 'ready'; evidence: DomainEvidence };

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
  const [state, setState] = useState<Result>({ kind: 'idle' });
  const percent = new Intl.NumberFormat(locale, { style: 'percent' });
  const title = locale === 'ja' ? domain.titleJa : t('learningPlanDomain', { id: domain.id });

  async function load() {
    if (state.kind === 'loading' || state.kind === 'ready') return;
    setState({ kind: 'loading' });
    try {
      setState({
        kind: 'ready',
        evidence: await loadExamDomainEvidence(locale, certificationId, domain.id),
      });
    } catch {
      setState({ kind: 'failed' });
    }
  }

  return (
    <li className="plan-evidence-domain">
      <details
        onToggle={(event) => {
          if (event.currentTarget.open && state.kind === 'idle') void load();
        }}
      >
        <summary>
          {title} · {percent.format(domain.weight / 100)}
        </summary>
        {state.kind === 'loading' && <p role="status">{t('learningPlanEvidenceLoading')}</p>}
        {state.kind === 'failed' && (
          <div className="plan-evidence-retry">
            <p role="alert">{t('learningPlanEvidenceLoadFailed')}</p>
            <button type="button" onClick={() => void load()}>
              {t('progressRetry')}
            </button>
          </div>
        )}
        {state.kind === 'ready' && <DomainDetails evidence={state.evidence} showDate={showDate} />}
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
