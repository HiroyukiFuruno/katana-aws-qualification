import { useId } from 'react';
import { usePreferences } from '../preferences';

export function PlanCalendarTiming({
  timed,
  time,
  timeZone,
  disabled,
  onTimed,
  onTime,
  onTimeZone,
}: {
  timed: boolean;
  time: string;
  timeZone: string;
  disabled: boolean;
  onTimed(value: boolean): void;
  onTime(value: string): void;
  onTimeZone(value: string): void;
}) {
  const { t } = usePreferences();
  const timeZonesId = useId();
  const zoneOptions =
    typeof Intl.supportedValuesOf === 'function' ? Intl.supportedValuesOf('timeZone') : [];
  return (
    <fieldset className="layout-stack" disabled={disabled}>
      <legend>{t('learningPlanCalendarDateType')}</legend>
      <label className="choice">
        <input
          type="radio"
          name={`${timeZonesId}-timing`}
          checked={!timed}
          onChange={() => onTimed(false)}
        />
        {t('learningPlanCalendarAllDay')}
      </label>
      <label className="choice">
        <input
          type="radio"
          name={`${timeZonesId}-timing`}
          checked={timed}
          onChange={() => onTimed(true)}
        />
        {t('learningPlanCalendarTimed')}
      </label>
      {timed && (
        <div className="plan-calendar-clock">
          <label>
            {t('learningPlanCalendarTime')}
            <input type="time" required value={time} onChange={(event) => onTime(event.target.value)} />
          </label>
          <label>
            {t('learningPlanCalendarTimeZone')}
            <input
              required
              list={timeZonesId}
              value={timeZone}
              onChange={(event) => onTimeZone(event.target.value)}
            />
          </label>
          <datalist id={timeZonesId}>
            {['UTC', ...zoneOptions].map((zone) => (
              <option key={zone} value={zone} />
            ))}
          </datalist>
          <p className="muted">{t('learningPlanCalendarTimedHelp')}</p>
        </div>
      )}
    </fieldset>
  );
}
