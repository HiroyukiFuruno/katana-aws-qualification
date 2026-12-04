import { useRef, useState } from 'react';
import type { Message } from '../messages';
import { usePreferences } from '../preferences';
import {
  calendarDeliveryProblem,
  calendarPreviewError,
  deliveryOutcomeMessage,
} from './calendarConnectionOutcome';
import type { CalendarPreviewInput, previewPlanCalendar } from './calendarPreview';
import { registrationSchedule } from './calendarRegistrationHelpers';
import type {
  CalendarConfirmation,
  CalendarDeliveryOutcome,
  createConnectedCalendarClient,
} from './connectedCalendarClient';
import { browserIanaTimeZone, validIanaTimeZone } from './connectedCalendarResponse';
export function CalendarRegistration({
  client,
  destination,
  request,
  input,
  disabled,
  onBusy,
  onRegistered,
}: {
  client: ReturnType<typeof createConnectedCalendarClient>;
  destination: string;
  request: CalendarConfirmation;
  input: CalendarPreviewInput;
  disabled: boolean;
  onBusy(value: boolean): void;
  onRegistered?(): void;
}) {
  const { locale, t } = usePreferences();
  const [review, setReview] = useState<ReturnType<typeof previewPlanCalendar>>();
  const [results, setResults] = useState<CalendarDeliveryOutcome[]>();
  const [busy, setBusy] = useState(false);
  const inFlight = useRef(false);
  const [problem, setProblem] = useState<Message>();
  const [destinationTimeZone, setDestinationTimeZone] = useState(browserIanaTimeZone);
  const outlookAllDay = request.provider === 'outlook' && request.mode.kind === 'all-day';
  const connectionChanged = problem === 'learningPlanCalendarConnectionChanged';
  const unavailable = disabled || busy || connectionChanged;
  const invalidTimeZone = outlookAllDay && !validIanaTimeZone(destinationTimeZone);
  async function confirm() {
    if (inFlight.current || unavailable || invalidTimeZone || !input.selected.size) return;
    inFlight.current = true;
    const selected = new Set(input.selected);
    const mode = { ...input.mode };
    const snapshot = { ...input, selected, mode };
    const delivery = { ...request, mode };
    onBusy(true);
    setBusy(true);
    setProblem(undefined);
    try {
      let items: ReturnType<typeof previewPlanCalendar>;
      try {
        const module = await import('./calendarPreview');
        items = module.previewPlanCalendar(snapshot);
      } catch (error) {
        setProblem(calendarPreviewError(error));
        return;
      }
      if (items.some(({ item }) => !item.href)) {
        setProblem('learningPlanCalendarPlanChanged');
        return;
      }
      setReview(items);
      const result = await client.deliver({
        ...delivery,
        mode: outlookAllDay ? { kind: 'all-day', timeZone: destinationTimeZone } : delivery.mode,
        locale,
        activityIds: items.map(({ item }) => item.id),
      });
      if (Array.isArray(result)) {
        setResults(result);
        if (result.some((entry) => entry.status === 'created' || entry.status === 'existing'))
          onRegistered?.();
      } else {
        setProblem(calendarDeliveryProblem(result));
      }
    } catch {
      setProblem('learningPlanCalendarConnectionError');
    } finally {
      inFlight.current = false;
      onBusy(false);
      setBusy(false);
    }
  }
  const schedule = registrationSchedule(locale, review, request.mode);
  const canRetry = results?.some(
    ({ status }) => status === 'retryable' || (status === 'unknown' && request.provider === 'google'),
  );

  return (
    <section className="layout-stack" aria-busy={busy}>
      {problem && <p role="alert">{t(problem)}</p>}
      {busy && <p role="status">{t('learningPlanCalendarRegistering')}</p>}
      {!review || !schedule ? (
        <>
          <p>
            <strong>{t('learningPlanCalendarReviewDestination', { destination })}</strong>
          </p>
          {outlookAllDay && invalidTimeZone && (
            <label>
              {t('learningPlanCalendarTimeZone')}
              <input
                type="text"
                value={destinationTimeZone}
                onChange={(event) => setDestinationTimeZone(event.target.value)}
                aria-invalid={invalidTimeZone}
                autoComplete="off"
                spellCheck={false}
              />
            </label>
          )}
          <button
            type="button"
            className="primary"
            disabled={unavailable || invalidTimeZone || !input.selected.size}
            onClick={() => void confirm()}
          >
            {t('learningPlanCalendarActions')}
          </button>
        </>
      ) : (
        <>
          <p>
            <strong>{t('learningPlanCalendarReviewDestination', { destination })}</strong>
          </p>
          {request.mode.kind === 'timed' && <p>{request.mode.timeZone}</p>}
          {outlookAllDay && invalidTimeZone && (
            <label>
              {t('learningPlanCalendarTimeZone')}
              <input
                type="text"
                value={destinationTimeZone}
                onChange={(event) => setDestinationTimeZone(event.target.value)}
                aria-invalid={invalidTimeZone}
                autoComplete="off"
                spellCheck={false}
              />
            </label>
          )}
          <ul className="plan-calendar-items">
            {review.map(({ item, interval }) => {
              const result = results?.find(({ activityId }) => activityId === item.id);
              const when =
                interval.kind === 'timed'
                  ? schedule.formatRange(interval.start, interval.end)
                  : schedule.format(new Date(`${interval.start}T00:00:00Z`));
              return (
                <li key={item.id}>
                  <strong>{item.title}</strong>
                  <small>{when}</small>
                  {result && <small role="status">{t(deliveryOutcomeMessage(result))}</small>}
                </li>
              );
            })}
          </ul>
          <div className="plan-calendar-selection">
            {(!results || canRetry) && (
              <button
                type="button"
                className="primary"
                disabled={unavailable || invalidTimeZone}
                onClick={() => void confirm()}
              >
                {t(results ? 'learningPlanCalendarDeliveryRetry' : 'learningPlanCalendarConfirm')}
              </button>
            )}
            <button
              type="button"
              disabled={busy}
              onClick={() => {
                setReview(undefined);
                setResults(undefined);
                if (!connectionChanged) setProblem(undefined);
              }}
            >
              {t('back')}
            </button>
          </div>
        </>
      )}
    </section>
  );
}
