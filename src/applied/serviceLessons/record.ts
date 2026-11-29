import { appliedSlidePrefix } from '../../learningStorage';

const appliedServiceLessonRecordPrefix = `${appliedSlidePrefix}service.`;

export type AppliedServiceLessonOwner =
  | { readonly kind: 'guest' }
  | { readonly kind: 'member'; readonly userId: string };

export type AppliedServiceLessonAnswer = Readonly<{
  actionId: string;
  reasonId: string;
}>;

type Answers = Readonly<Record<string, AppliedServiceLessonAnswer>>;

export type AppliedServiceLessonRecord = Readonly<{
  answers: Answers;
  planAssessmentVersion?: string;
  pastAnswers?: readonly Answers[];
  stepId: string;
}>;

export type AppliedServiceLessonQuestion = Readonly<{
  actionIds: readonly string[];
  id: string;
  reasonIds: readonly string[];
}>;

export type AppliedServiceLessonSchema = Readonly<{
  questions: readonly AppliedServiceLessonQuestion[];
  stepIds: readonly string[];
}>;

type ObjectValue = Record<string, unknown>;

function object(value: unknown): ObjectValue | undefined {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? (value as ObjectValue)
    : undefined;
}

function requiredId(value: string, label: string) {
  if (!value.trim()) throw new Error(`${label} must not be empty`);
  return value;
}

function uniqueIds(ids: readonly string[], label: string) {
  const known = new Set<string>();
  for (const id of ids) {
    requiredId(id, label);
    if (known.has(id)) throw new Error(`${label} must be unique`);
    known.add(id);
  }
  return known;
}

function schemaIndex(schema: AppliedServiceLessonSchema) {
  const steps = uniqueIds(schema.stepIds, 'stepId');
  const firstStepId = schema.stepIds[0];
  if (!firstStepId) throw new Error('stepIds must include an initial step');

  const questions = new Map<string, { actions: Set<string>; reasons: Set<string> }>();
  for (const question of schema.questions) {
    requiredId(question.id, 'questionId');
    if (questions.has(question.id)) throw new Error('questionId must be unique');
    questions.set(question.id, {
      actions: uniqueIds(question.actionIds, 'actionId'),
      reasons: uniqueIds(question.reasonIds, 'reasonId'),
    });
  }
  return { firstStepId, questions, steps };
}

function answer(value: unknown, allowed: { actions: Set<string>; reasons: Set<string> }) {
  const entry = object(value);
  if (!entry || typeof entry.actionId !== 'string' || typeof entry.reasonId !== 'string')
    return undefined;
  if (!allowed.actions.has(entry.actionId) || !allowed.reasons.has(entry.reasonId)) return undefined;
  return { actionId: entry.actionId, reasonId: entry.reasonId };
}

function normalizedAnswers(value: unknown, questions: ReturnType<typeof schemaIndex>['questions']) {
  const answers: Record<string, AppliedServiceLessonAnswer> = {};
  for (const [questionId, savedAnswer] of Object.entries(object(value) ?? {})) {
    const valid = questions.get(questionId);
    if (!valid) continue;
    const submitted = answer(savedAnswer, valid);
    if (submitted) answers[questionId] = submitted;
  }
  return answers;
}

function normalizedRecord(value: unknown, schema: AppliedServiceLessonSchema) {
  const saved = object(value);
  if (!saved) return undefined;
  const index = schemaIndex(schema);
  const version = saved.planAssessmentVersion;
  const pastAnswers = (Array.isArray(saved.pastAnswers) ? saved.pastAnswers : [])
    .map((entry) => normalizedAnswers(entry, index.questions))
    .filter((entry) => Object.keys(entry).length > 0);
  return {
    answers: normalizedAnswers(saved.answers, index.questions),
    planAssessmentVersion:
      typeof version === 'string' && /^[a-f0-9]{64}$/.test(version) ? version : undefined,
    ...(pastAnswers.length ? { pastAnswers } : {}),
    stepId:
      typeof saved.stepId === 'string' && index.steps.has(saved.stepId)
        ? saved.stepId
        : index.firstStepId,
  };
}

function assertWritableRecord(record: AppliedServiceLessonRecord, schema: AppliedServiceLessonSchema) {
  const index = schemaIndex(schema);
  if (!index.steps.has(record.stepId)) throw new Error('stepId is not allowed');
  for (const answers of [record.answers, ...(record.pastAnswers ?? [])]) {
    for (const [questionId, submitted] of Object.entries(answers)) {
      const allowed = index.questions.get(questionId);
      if (!allowed || !answer(submitted, allowed)) throw new Error('answer is not allowed');
    }
  }
}

export function appliedServiceLessonRecordKey(lessonId: string, owner: AppliedServiceLessonOwner) {
  const stableLessonId = requiredId(lessonId, 'lessonId');
  const scope =
    owner.kind === 'member'
      ? `member.${encodeURIComponent(requiredId(owner.userId, 'userId'))}`
      : 'guest';
  return `${appliedServiceLessonRecordPrefix}${scope}.${encodeURIComponent(stableLessonId)}`;
}

export function decodeAppliedServiceLessonRecord(
  serialized: string,
  schema: AppliedServiceLessonSchema,
): AppliedServiceLessonRecord | undefined {
  try {
    return normalizedRecord(JSON.parse(serialized), schema);
  } catch {
    return undefined;
  }
}

export function encodeAppliedServiceLessonRecord(
  record: AppliedServiceLessonRecord,
  schema: AppliedServiceLessonSchema,
) {
  assertWritableRecord(record, schema);
  return JSON.stringify(record);
}
