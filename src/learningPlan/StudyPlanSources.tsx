import { usePreferences } from '../preferences';
import { studyEstimateMinutes } from './estimates';
import type { PlanContent } from './planData';

export function StudyPlanSources({
  content,
  showDate,
}: {
  content: PlanContent;
  showDate(value: string): string;
}) {
  const { locale, t } = usePreferences();
  const { guide, domains, hasAppliedLessons } = content;
  const percent = new Intl.NumberFormat(locale, { style: 'percent' });
  const localSource = guide.availability?.find((entry) => entry.locale === 'ja');
  const jaRetirement = localSource?.lastExamOn;
  const englishSource = guide.availability?.find((entry) => entry.locale === 'en');
  const enRetirement = englishSource?.lastExamOn;
  return (
    <>
      {guide.status === 'official-date-conflict' &&
        localSource &&
        englishSource &&
        jaRetirement &&
        enRetirement && (
          <p className="notice">
            {t('learningPlanDateConflict')}{' '}
            <a href={localSource.url} hrefLang="ja">
              {t('learningPlanSourceJapanese', { date: showDate(jaRetirement) })}
            </a>
            {' · '}
            <a href={englishSource.url} hrefLang="en">
              {t('learningPlanSourceEnglish', { date: showDate(enRetirement) })}
            </a>
          </p>
        )}
      {guide.status === 'announced' && localSource?.registrationOn && (
        <p>{t('learningPlanRegistration', { date: showDate(localSource.registrationOn) })}</p>
      )}
      {guide.status === 'beta' &&
        guide.officialFormatUrl &&
        guide.examMinutes &&
        guide.examQuestions && (
          <p>
            <a href={guide.officialFormatUrl} hrefLang="ja">
              {t('learningPlanBetaFormat', {
                minutes: guide.examMinutes,
                questions: guide.examQuestions,
              })}
            </a>
          </p>
        )}
      {!hasAppliedLessons && <p className="notice">{t('learningPlanNoApplied')}</p>}
      {domains.some(({ coverage }) => !coverage) && <p role="status">{t('learningPlanUncovered')}</p>}
      <details>
        <summary>{t('learningPlanSources')}</summary>
        <p>
          <a href={guide.guideUrl} hrefLang="ja">
            {t('certOfficial')}
          </a>{' '}
          {t('learningPlanVerified', { date: showDate(guide.verifiedOn) })}
        </p>
        <ul>
          {domains.map(({ id, titleJa, weight, coverage }) => (
            <li key={id}>
              {locale === 'ja' ? titleJa : t('learningPlanDomain', { id })} ·{' '}
              {percent.format(weight / 100)}
              {!coverage && <> · {t('learningPlanMissing')}</>}
            </li>
          ))}
        </ul>
      </details>
      <details>
        <summary>{t('learningPlanEstimateSources')}</summary>
        <p>
          {t('learningPlanEstimateLesson', {
            reading: studyEstimateMinutes.lessonReading,
            checkpoint: studyEstimateMinutes.lessonCheckpoint,
            recap: studyEstimateMinutes.lessonRecap,
          })}
        </p>
        <p>
          {t('learningPlanEstimateApplied', {
            reading: studyEstimateMinutes.appliedSection,
            question: studyEstimateMinutes.appliedQuestion,
          })}
        </p>
        <p>
          {t('learningPlanEstimateReviewMock', {
            review: studyEstimateMinutes.reviewPerUnit,
            mock: content.mockMinutes,
          })}
        </p>
        <p>{t('learningPlanVerified', { date: showDate(guide.kaqEstimateCheckedOn) })}</p>
      </details>
    </>
  );
}
