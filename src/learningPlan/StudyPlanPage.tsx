import { useState } from 'react';
import { localePath } from '../locales';
import { dateInTimezone } from '../milestones/dates';
import { usePreferences } from '../preferences';
import { studyUnitLoader } from '../qualificationLearning/loadStudyUnit';
import { useContent } from '../useContent';
import { buildPlanContents, type PlanContent, planCourses, planGuides } from './planData';
import { planSchedule, type Schedule } from './planSchedule';
import { defaultOptions, type PlanOptions, StudyPlanOptions } from './StudyPlanOptions';
import { StudyPlanResult } from './StudyPlanResult';
import './study-plan.css';

type View =
  | { status: 'initial' | 'loading' | 'failed' }
  | { status: 'ready'; name: string; content: PlanContent; schedule: Schedule };

function today() {
  return dateInTimezone(new Date().toISOString(), Intl.DateTimeFormat().resolvedOptions().timeZone);
}

export default function StudyPlanPage() {
  const { locale, t } = usePreferences();
  const { content } = useContent();
  const [courseId, setCourseId] = useState('');
  const [startOn, setStartOn] = useState(today);
  const [options, setOptions] = useState<PlanOptions>(defaultOptions);
  const [view, setView] = useState<View>({ status: 'initial' });
  const busy = view.status === 'loading';
  const clear = () => setView({ status: 'initial' });

  async function prepare() {
    const guide = planGuides[courseId];
    if (!guide || busy) return;
    setView({ status: 'loading' });
    try {
      const unitIds = [...new Set(guide.domains.flatMap(({ unitIds }) => unitIds))];
      const entries = await Promise.all(
        unitIds.map(async (id) => {
          const load = studyUnitLoader(courseId, 'ja', id);
          return load ? ([id, await load()] as const) : undefined;
        }),
      );
      const available = new Map(entries.filter((entry) => entry !== undefined));
      const draft = buildPlanContents(courseId, locale, available, {
        review: t('learningPlanReviewActivity'),
        mock: t('milestoneKindMockExam'),
      });
      const schedule = planSchedule(draft.activities, {
        startOn,
        weeklyMinutes: Number(options.hours) * 60,
        deadline: options.deadline || undefined,
        freeWeekdays: options.freeWeekdays,
        daysOff: options.daysOff,
      });
      const name = content.certifications[courseId]?.name ?? courseId.toUpperCase();
      setView({ status: 'ready', name, content: draft, schedule });
    } catch {
      setView({ status: 'failed' });
    }
  }

  return (
    <main id="main" className="shell learning-plan">
      <header className="learning-plan-heading">
        <h1>{t('learningPlanTitle')}</h1>
        <p>{t('learningPlanIntro')}</p>
        <a href={localePath(locale, 'dashboard')}>{t('accountDashboard')}</a>
      </header>
      <form
        className="card learning-plan-form"
        onSubmit={(event) => {
          event.preventDefault();
          void prepare();
        }}
      >
        <fieldset disabled={busy}>
          <div className="plan-inputs">
            <label>
              {t('learningPlanCertification')}
              <select
                required
                value={courseId}
                onChange={({ target }) => {
                  setCourseId(target.value);
                  clear();
                }}
              >
                <option value="">{t('learningPlanChoose')}</option>
                {planCourses.map(({ id, name }) => (
                  <option value={id} key={id}>
                    {content.certifications[id]?.name ?? name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {t('learningPlanStart')}
              <input
                type="date"
                required
                value={startOn}
                onChange={({ target }) => {
                  setStartOn(target.value);
                  clear();
                }}
              />
            </label>
          </div>
          <StudyPlanOptions
            options={options}
            onChange={(value) => {
              setOptions(value);
              clear();
            }}
          />
          <button type="submit" className="primary">
            {t('learningPlanCreate')}
          </button>
        </fieldset>
      </form>
      {busy && <p role="status">{t('accountLoading')}</p>}
      {view.status === 'failed' && <p role="alert">{t('learningPlanLoadError')}</p>}
      {view.status === 'ready' && (
        <StudyPlanResult name={view.name} content={view.content} schedule={view.schedule} />
      )}
    </main>
  );
}
