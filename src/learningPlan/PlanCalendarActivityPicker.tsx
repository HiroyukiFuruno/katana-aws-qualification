import { usePreferences } from '../preferences';
import type { PlannedActivity } from './planSchedule';

export function PlanCalendarActivityPicker({
  items,
  selected,
  setSelected,
  disabled,
}: {
  items: readonly PlannedActivity[];
  selected: ReadonlySet<string>;
  setSelected(value: (previous: ReadonlySet<string>) => ReadonlySet<string>): void;
  disabled: boolean;
}) {
  const { locale, t } = usePreferences();
  const date = new Intl.DateTimeFormat(locale, { timeZone: 'UTC', dateStyle: 'medium' });
  const minute = new Intl.NumberFormat(locale, { style: 'unit', unit: 'minute' });
  return (
    <fieldset className="layout-stack" disabled={disabled}>
      <legend>{t('learningPlanCalendarEvents')}</legend>
      <div className="plan-calendar-selection">
        <button type="button" onClick={() => setSelected(() => new Set(items.map(({ id }) => id)))}>
          {t('learningPlanCalendarSelectAll')}
        </button>
        <button
          type="button"
          disabled={selected.size === 0}
          onClick={() => setSelected(() => new Set())}
        >
          {t('learningPlanCalendarClear')}
        </button>
      </div>
      <p role="status">{t('learningPlanCalendarCount', { count: selected.size })}</p>
      <ul className="plan-calendar-items">
        {items.map(({ id, title, date: plannedOn, minutes }) => (
          <li key={id}>
            <label className="choice">
              <input
                type="checkbox"
                checked={selected.has(id)}
                onChange={({ currentTarget: { checked } }) =>
                  setSelected((value) => {
                    const next = new Set(value);
                    if (checked) next.add(id);
                    else next.delete(id);
                    return next;
                  })
                }
              />
              <span>
                <strong>{title}</strong>
                <small>
                  <time dateTime={plannedOn}>{date.format(new Date(`${plannedOn}T00:00:00Z`))}</time>
                  {' · '}
                  {minute.format(minutes)}
                </small>
              </span>
            </label>
          </li>
        ))}
      </ul>
    </fieldset>
  );
}
