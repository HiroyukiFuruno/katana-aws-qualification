import { useState } from 'react';
import type { Message } from '../messages';
import { usePreferences } from '../preferences';
import { calendarPreviewError, deliveryOutcomeMessage } from './calendarConnectionOutcome';
import type { CalendarPreviewInput, previewPlanCalendar } from './calendarPreview';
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
}: {
  client: ReturnType<typeof createConnectedCalendarClient>;
  destination: string;
  request: CalendarConfirmation;
  input: CalendarPreviewInput;
  disabled: boolean;
  onBusy(value: boolean): void;
}) {
  const { locale, t } = usePreferences();
  const [review, setReview] = useState<ReturnType<typeof previewPlanCalendar>>();
  const [results, setResults] = useState<CalendarDeliveryOutcome[]>();
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<Message>();
  const [destinationTimeZone, setDestinationTimeZone] = useState(browserIanaTimeZone);
  const outlookAllDay = request.provider === 'outlook' && request.mode.kind === 'all-day';
  const connectionChanged = problem === 'learningPlanCalendarConnectionChanged';
  const unavailable = disabled || busy || connectionChanged;
  const invalidTimeZone = outlookAllDay && !validIanaTimeZone(destinationTimeZone);

  async function preview() {
    onBusy(true);
    setBusy(true);
    setProblem(undefined);
    try {
      const module = await import('./calendarPreview');
      const items = module.previewPlanCalendar(input);
      if (items.some(({ item }) => !item.href)) {
        setProblem('learningPlanCalendarPlanChanged');
        return;
      }
      setReview(items);
    } catch (error) {
      setProblem(calendarPreviewError(error));
    } finally {
      onBusy(false);
      setBusy(false);
    }
  }

  async function confirm() {
    if (!review || unavailable || invalidTimeZone) return;
    onBusy(true);
    setBusy(true);
    setProblem(undefined);
    try {
      const result = await client.deliver({
        ...request,
        mode: outlookAllDay ? { kind: 'all-day', timeZone: destinationTimeZone } : request.mode,
        locale,
        activityIds: review.map(({ item }) => item.id),
      });
      if (Array.isArray(result)) setResults(result);
      else {
        const messages = {
          'stale-plan': 'learningPlanCalendarPlanChanged',
          'stale-connection': 'learningPlanCalendarConnectionChanged',
          'invalid-event-time': 'learningPlanCalendarTimeInvalid',
          'provider-unavailable': 'learningPlanCalendarConnectionUnavailable',
        } as const;
        setProblem(
          Object.hasOwn(messages, result.status)
            ? messages[result.status as keyof typeof messages]
            : 'learningPlanCalendarConnectionError',
        );
      }
    } catch {
      setProblem('learningPlanCalendarConnectionError');
    } finally {
      onBusy(false);
      setBusy(false);
    }
  }

  const schedule =
    review &&
    new Intl.DateTimeFormat(locale, {
      dateStyle: 'medium',
      ...(request.mode.kind === 'timed'
        ? { timeStyle: 'short', timeZone: request.mode.timeZone }
        : { timeZone: 'UTC' }),
    });
  const canRetry = results?.some(
    ({ status }) => status === 'retryable' || (status === 'unknown' && request.provider === 'google'),
  );

  return (
    <section className="layout-stack" aria-busy={busy}>
      {problem && <p role="alert">{t(problem)}</p>}
      {busy && <p role="status">{t('learningPlanCalendarRegistering')}</p>}
      {!review || !schedule ? (
        <button
          type="button"
          disabled={unavailable || !input.selected.size}
          onClick={() => void preview()}
        >
          {t('learningPlanCalendarPreview')}
        </button>
      ) : (
        <>
          <p>
            <strong>{t('learningPlanCalendarReviewDestination', { destination })}</strong>
          </p>
          {request.mode.kind === 'timed' && <p>{request.mode.timeZone}</p>}
          {outlookAllDay && (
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
