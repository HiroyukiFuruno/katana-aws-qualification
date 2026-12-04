import type { StudyCheckpoint, StudyUnit } from './types.ts';

export type QualificationProgressResponse = {
  selected: string[];
  submitted: boolean;
  signature: string;
};

export type QualificationProgress = {
  stepId: string;
  responses: Record<string, QualificationProgressResponse>;
  unresolvedReached?: readonly string[];
};

type ProgressInput = {
  stepId: string;
  responses: Record<string, QualificationProgressResponse>;
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

function canonicalQuestion(question: StudyCheckpoint): string {
  return JSON.stringify({
    prompt: question.prompt,
    choices: question.choices.map(({ id, text, explanation }) => ({ id, text, explanation })),
    correct: question.correct,
  });
}

// 日本語原稿の変更を検出し、別言語への切り替えでは回答を失わない。
function digest(value: string): string {
  let hash = 0xcbf29ce484222325n;
  for (const byte of new TextEncoder().encode(value)) {
    hash ^= BigInt(byte);
    hash = BigInt.asUintN(64, hash * 0x100000001b3n);
  }
  return hash.toString(16).padStart(16, '0');
}

export function studyCheckpointSignature(question: StudyCheckpoint): string {
  return `v1-${digest(canonicalQuestion(question))}`;
}

export function encodeQualificationProgress(progress: ProgressInput): string {
  return JSON.stringify({ stepId: progress.stepId, responses: progress.responses });
}

export function decodeQualificationProgress(
  value: unknown,
  unit: Pick<StudyUnit, 'checkpoints'>,
  availableStepIds: readonly string[],
): QualificationProgress {
  if (!isRecord(value) || typeof value.stepId !== 'string' || !isRecord(value.responses)) {
    throw new Error('Invalid qualification progress.');
  }
  if (!availableStepIds.length) throw new Error('Qualification progress has no available steps.');

  const questions = new Map(unit.checkpoints.map((question) => [question.id, question]));
  const responses: Record<string, QualificationProgressResponse> = {};
  for (const [questionId, raw] of Object.entries(value.responses)) {
    const question = questions.get(questionId);
    if (!question || !isRecord(raw)) continue;
    const selected = raw.selected;
    if (
      !Array.isArray(selected) ||
      !selected.every((id): id is string => typeof id === 'string') ||
      new Set(selected).size !== selected.length ||
      !selected.every((id) => question.choices.some((choice) => choice.id === id)) ||
      typeof raw.submitted !== 'boolean' ||
      typeof raw.signature !== 'string' ||
      raw.signature !== studyCheckpointSignature(question)
    )
      continue;

    // 問題が変わり必要な選択数が変わった回答を、提出済みとして復元しない。
    if (raw.submitted && (selected.length !== question.correct.length || selected.length === 0)) {
      continue;
    }
    responses[questionId] = {
      selected: [...selected],
      submitted: raw.submitted,
      signature: raw.signature,
    };
  }

  const sectionId = value.stepId.split('/')[0];
  return {
    stepId: availableStepIds.includes(value.stepId)
      ? value.stepId
      : availableStepIds.includes(sectionId)
        ? sectionId
        : availableStepIds[0],
    responses,
  };
}

export function readQualificationProgress(
  value: unknown,
  unit: Pick<StudyUnit, 'checkpoints'>,
  availableStepIds: readonly string[],
): QualificationProgress {
  if (typeof value === 'string') {
    try {
      return decodeQualificationProgress(JSON.parse(value), unit, availableStepIds);
    } catch (error) {
      if (error instanceof SyntaxError) throw new Error('Invalid qualification progress.');
      throw error;
    }
  }
  return decodeQualificationProgress(value, unit, availableStepIds);
}
