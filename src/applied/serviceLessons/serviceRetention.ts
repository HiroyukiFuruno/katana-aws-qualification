import { type DecisionAnswer, type DecisionQuestion, evaluateDecision } from './assessment';

const day = 24 * 60 * 60 * 1000;
export const retentionDelay = 7 * day;
export const retentionRetryDelay = day;

export type ServiceRetentionRecord = Readonly<{
  observedCompletionAt: string;
  retryAt?: string;
  masteredAt?: string;
  failedAttempts: number;
  answers: Readonly<Record<string, DecisionAnswer>>;
}>;

type Value = Record<string, unknown>;

function object(value: unknown): Value | undefined {
  return value && typeof value === 'object' && !Array.isArray(value) ? (value as Value) : undefined;
}

function timestamp(value: unknown): string | undefined {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}T/u.test(value)) return undefined;
  const date = new Date(value);
  return Number.isFinite(date.valueOf()) && date.toISOString() === value ? value : undefined;
}

export function retentionAvailableAt(record: ServiceRetentionRecord) {
  return (
    record.retryAt ?? new Date(Date.parse(record.observedCompletionAt) + retentionDelay).toISOString()
  );
}

export function serviceRetentionState(record: ServiceRetentionRecord | undefined, now: number) {
  if (!record) return 'not-scheduled';
  if (record.masteredAt) return 'mastered';
  if (Date.parse(retentionAvailableAt(record)) <= now) return 'available';
  return record.retryAt ? 'waiting-to-retry' : 'waiting';
}

export function startServiceRetention(now: number): ServiceRetentionRecord {
  return { observedCompletionAt: new Date(now).toISOString(), failedAttempts: 0, answers: {} };
}

function readAnswer(value: unknown, question: DecisionQuestion) {
  const answer = object(value);
  const actionId = answer?.actionId;
  const reasonId = answer?.reasonId;
  return typeof actionId === 'string' &&
    typeof reasonId === 'string' &&
    question.actions.some((choice) => choice.id === actionId) &&
    question.reasons.some((choice) => choice.id === reasonId)
    ? { actionId, reasonId }
    : undefined;
}

export function readServiceRetention(
  serialized: string,
  questions: readonly DecisionQuestion[],
): ServiceRetentionRecord | undefined {
  try {
    const data = object(JSON.parse(serialized));
    const observedCompletionAt = timestamp(data?.observedCompletionAt);
    const failedAttempts = data?.failedAttempts;
    if (
      !observedCompletionAt ||
      typeof failedAttempts !== 'number' ||
      !Number.isSafeInteger(failedAttempts) ||
      failedAttempts < 0
    )
      return undefined;
    const previous = object(data?.answers);
    const answers: Record<string, DecisionAnswer> = {};
    for (const question of questions) {
      const value = previous?.[question.id];
      if (value === undefined) continue;
      const answer = readAnswer(value, question);
      if (!answer || question !== questions[Object.keys(answers).length]) return undefined;
      answers[question.id] = answer;
    }
    const retryAt = timestamp(data?.retryAt);
    const masteredAt = timestamp(data?.masteredAt);
    if ((data?.retryAt !== undefined && !retryAt) || (data?.masteredAt !== undefined && !masteredAt))
      return undefined;
    if (Boolean(retryAt) !== failedAttempts > 0) return undefined;
    if (
      questions.length > 0 &&
      Boolean(masteredAt) !== (Object.keys(answers).length === questions.length)
    )
      return undefined;
    if (
      retryAt &&
      Date.parse(retryAt) < Date.parse(observedCompletionAt) + retentionDelay + retentionRetryDelay
    )
      return undefined;
    if (
      masteredAt &&
      (Date.parse(masteredAt) <
        Date.parse(retryAt ?? retentionAvailableAt({ observedCompletionAt, failedAttempts, answers })) ||
        !questions.every((question) => evaluateDecision(question, answers[question.id]) === 'correct'))
    )
      return undefined;
    return { observedCompletionAt, failedAttempts, answers, retryAt, masteredAt };
  } catch {
    return undefined;
  }
}

export function answerServiceRetention(
  record: ServiceRetentionRecord,
  questions: readonly DecisionQuestion[],
  questionId: string,
  answer: DecisionAnswer,
  now: number,
): ServiceRetentionRecord {
  if (serviceRetentionState(record, now) !== 'available') return record;
  const next = questions.find(({ id }) => !record.answers[id]);
  if (!next || next.id !== questionId || !readAnswer(answer, next)) return record;
  const answers = { ...record.answers, [questionId]: answer };
  if (questions.some(({ id }) => !answers[id])) return { ...record, answers };
  if (questions.every((question) => evaluateDecision(question, answers[question.id]) === 'correct'))
    return { ...record, answers, masteredAt: new Date(now).toISOString() };
  return {
    ...record,
    answers: {},
    retryAt: new Date(now + retentionRetryDelay).toISOString(),
    failedAttempts: record.failedAttempts + 1,
  };
}
