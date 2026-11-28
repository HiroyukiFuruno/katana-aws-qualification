import { usePreferences } from '../preferences';
import { defaultWeeklyMinutes } from './planSchedule';

export type PlanOptions = {
  hours: string;
  deadline: string;
  freeWeekdays: number[];
  daysOff: string[];
};

export const defaultOptions: PlanOptions = {
  hours: String(defaultWeeklyMinutes / 60),
  deadline: '',
  freeWeekdays: [0, 1, 2, 3, 4, 5, 6],
  daysOff: [],
};

export function StudyPlanOptions({
  options,
  onChange,
}: {
  options: PlanOptions;
  onChange(value: PlanOptions): void;
}) {
  const { locale, t } = usePreferences();
  const date = new Intl.DateTimeFormat(locale, { weekday: 'short', timeZone: 'UTC' });
  const weekdays = [1, 2, 3, 4, 5, 6, 0];
  return (
    <details className="plan-options">
      <summary>{t('learningPlanOptions')}</summary>
      <div className="plan-inputs">
        <label>
          {t('learningPlanHours')}
          <input
            type="number"
            min="0.5"
            max="168"
            step="0.5"
            required
            value={options.hours}
            onChange={({ target }) => onChange({ ...options, hours: target.value })}
          />
        </label>
        <label>
          {t('learningPlanDeadline')}
          <input
            type="date"
            value={options.deadline}
            onChange={({ target }) => onChange({ ...options, deadline: target.value })}
          />
        </label>
      </div>
      <fieldset>
        <legend>{t('learningPlanWeekdays')}</legend>
        <div className="plan-days">
          {weekdays.map((day) => (
            <label key={day}>
              <input
                type="checkbox"
                checked={options.freeWeekdays.includes(day)}
                onChange={({ target }) =>
                  onChange({
                    ...options,
                    freeWeekdays: target.checked
                      ? [...options.freeWeekdays, day]
                      : options.freeWeekdays.filter((value) => value !== day),
                  })
                }
              />
              {date.format(new Date(Date.UTC(2026, 0, 4 + day)))}
            </label>
          ))}
        </div>
      </fieldset>
      <label>
        {t('learningPlanDayOff')}
        <input
          type="date"
          value=""
          onChange={({ target }) => {
            if (!target.value || options.daysOff.includes(target.value)) return;
            onChange({ ...options, daysOff: [...options.daysOff, target.value].sort() });
          }}
        />
      </label>
      {options.daysOff.length > 0 && (
        <ul className="plan-excluded-days">
          {options.daysOff.map((day) => (
            <li key={day}>
              <time dateTime={day}>{day}</time>
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...options,
                    daysOff: options.daysOff.filter((value) => value !== day),
                  })
                }
              >
                {t('learningPlanRemoveDay', { date: day })}
              </button>
            </li>
          ))}
        </ul>
      )}
    </details>
  );
}
