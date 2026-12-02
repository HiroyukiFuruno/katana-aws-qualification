import { usePreferences } from '../preferences';
import { useContent } from '../useContent';
import { planCourses } from './planData';
import { type PlanOptions, StudyPlanOptions } from './StudyPlanOptions';

export type StudyPlanDraft = {
  certificationId: string;
  startOn: string;
  options: PlanOptions;
};

export function StudyPlanForm({
  draft,
  disabled,
  onChange,
  onSubmit,
}: {
  draft: StudyPlanDraft;
  disabled: boolean;
  onChange(value: StudyPlanDraft): void;
  onSubmit(): void;
}) {
  const { t } = usePreferences();
  const { content } = useContent();
  return (
    <form
      className="card learning-plan-form"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <fieldset disabled={disabled}>
        <div className="plan-inputs">
          <label>
            {t('learningPlanCertification')}
            <select
              required
              value={draft.certificationId}
              onChange={({ target }) => {
                onChange({ ...draft, certificationId: target.value });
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
              value={draft.startOn}
              onChange={({ target }) => {
                onChange({ ...draft, startOn: target.value });
              }}
            />
          </label>
        </div>
        <StudyPlanOptions
          options={draft.options}
          onChange={(options) => onChange({ ...draft, options })}
        />
        <button type="submit" className="primary">
          {t('learningPlanCreate')}
        </button>
      </fieldset>
    </form>
  );
}
