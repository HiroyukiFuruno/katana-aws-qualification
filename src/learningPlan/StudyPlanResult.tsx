import type { ReactNode } from 'react';
import { usePreferences } from '../preferences';
import { planExamWindow } from './examWindow';
import type { PlanContent } from './planData';
import type { Schedule } from './planSchedule';
import { StudyPlanSources } from './StudyPlanSources';

export function StudyPlanResult({
  actions,
  name,
  content,
  schedule,
}: {
  actions?: ReactNode;
  name: string;
  content: PlanContent;
  schedule: Schedule;
}) {
  const { locale, t } = usePreferences();
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' });
  const minute = new Intl.NumberFormat(locale, { style: 'unit', unit: 'minute' });
  const hour = new Intl.NumberFormat(locale, { style: 'unit', unit: 'hour' });
  const duration = (minutes: number) => {
    if (minutes < 60) return minute.format(minutes);
    const remainder = minutes % 60;
    const hours = hour.format(Math.floor(minutes / 60));
    return remainder > 0 ? `${hours} ${minute.format(remainder)}` : hours;
  };
  const showDate = (value: string) => date.format(new Date(`${value}T00:00:00Z`));
  if (schedule.status !== 'scheduled') {
    const failures = {
      'invalid-date': 'learningPlanInvalidDate',
      'invalid-pace': 'learningPlanInvalidPace',
      'no-study-days': 'learningPlanNoStudyDays',
      'no-activities': 'learningPlanLoadError',
    } as const;
    return (
      <p role="alert" className="notice">
        {schedule.status === 'long-session'
          ? t('learningPlanLongSession', { minutes: duration(schedule.requiredMinutes) })
          : t(failures[schedule.status])}
      </p>
    );
  }

  const examWindow = planExamWindow(content.guide, schedule.finishOn);
  return (
    <section className="card learning-plan-result" aria-labelledby="plan-preview-title">
      <h2 id="plan-preview-title">{t('learningPlanPreview', { certification: name })}</h2>
      <p role="status">
        {t('learningPlanFinish', {
          date: showDate(schedule.finishOn),
          minutes: duration(schedule.totalMinutes),
        })}
      </p>
      {!schedule.withinDeadline && (
        <p role="status" className="notice">
          {t('learningPlanMissedDeadline')}
        </p>
      )}
      <p>{t('learningPlanEstimate')}</p>
      {examWindow !== 'within-published-dates' && (
        <p role="status" className="notice">
          {t(
            examWindow === 'after-all-dates'
              ? 'learningPlanAfterExamDates'
              : 'learningPlanOutsideAnExamDate',
          )}
        </p>
      )}
      {actions}
      <StudyPlanSources content={content} showDate={showDate} />
      {schedule.weeks.map(({ from, activities, minutes }) => (
        <section
          className="plan-week"
          key={from}
          aria-label={t('learningPlanWeek', { date: showDate(from) })}
        >
          <h3>{t('learningPlanWeek', { date: showDate(from) })}</h3>
          <p>{duration(minutes)}</p>
          <ul>
            {activities.map((activity) => (
              <li key={activity.id}>
                <time dateTime={activity.date}>{showDate(activity.date)}</time>
                {activity.href ? (
                  <a href={activity.href}>{activity.title}</a>
                ) : (
                  <span>{activity.title}</span>
                )}
                <span>{duration(activity.minutes)}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </section>
  );
}
