import { useState } from 'react';
import { isPlainDate } from '../milestones/dates';
import { usePreferences } from '../preferences';
import type { PlannedActivity } from './planSchedule';

export function SavedPlanDateForm({
  items,
  startOn,
  disabled,
  onChange,
}: {
  items: PlannedActivity[];
  startOn: string;
  disabled: boolean;
  onChange(id: string, date: string): void;
}) {
  const { t } = usePreferences();
  const [id, setId] = useState('');
  const [date, setDate] = useState('');
  return (
    <details>
      <summary>{t('learningPlanChangeDate')}</summary>
      <form
        className="saved-plan-date-form"
        onSubmit={(event) => {
          event.preventDefault();
          if (id && isPlainDate(date) && date >= startOn) onChange(id, date);
        }}
      >
        <fieldset disabled={disabled}>
          <div className="plan-inputs">
            <label>
              {t('learningPlanActivity')}
              <select
                value={id}
                required
                onChange={({ target }) => {
                  setId(target.value);
                  setDate(items.find((item) => item.id === target.value)?.date ?? '');
                }}
              >
                <option value="">{t('learningPlanChooseActivity')}</option>
                {items.map((item) => (
                  <option value={item.id} key={item.id}>
                    {item.title}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {t('learningPlanNewDate')}
              <input
                type="date"
                required
                min={startOn}
                value={date}
                onChange={({ target }) => setDate(target.value)}
              />
            </label>
          </div>
          <button type="submit">{t('learningPlanSaveDate')}</button>
        </fieldset>
      </form>
    </details>
  );
}
