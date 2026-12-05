import { useRef } from 'react';
import type { usePlanCompletion } from '../learningPlan/PlanCompletionNotice';
import { isCorrectAnswer } from '../questions';
import { type QualificationProgress, studyCheckpointSignature } from './progressCodec';
import type { StudyCheckpointResponse } from './StudyCheckpoint';
import type { StudyUnit } from './types';
import type { useQualificationDraft } from './useQualificationDraft';
import type { useQualificationProgress } from './useQualificationProgress';

export function useQualificationResponseActions(input: {
  questionId?: string;
  unit: StudyUnit;
  canonical: StudyUnit;
  stepId: string;
  saved: ReturnType<typeof useQualificationProgress>;
  draft: ReturnType<typeof useQualificationDraft>;
  completion: ReturnType<typeof usePlanCompletion>;
}) {
  const { questionId, unit, canonical, stepId, saved, draft, completion } = input;
  const pendingCompletion = useRef(false);
  const pendingDraft = useRef<{ id: string; selected: string[]; submitted: boolean } | undefined>(
    undefined,
  );

  function allCorrect(value: QualificationProgress) {
    return unit.checkpoints.every((item) => {
      const answer = value.responses[item.id];
      return answer?.submitted && isCorrectAnswer(item, answer.selected);
    });
  }
  function afterSave(value: QualificationProgress) {
    const pending = pendingDraft.current;
    const currentDraft = pending ? draft.draftsRef.current[pending.id] : undefined;
    const currentDraftMatchesPending = Boolean(
      pending &&
        currentDraft &&
        JSON.stringify(currentDraft.selected) === JSON.stringify(pending.selected) &&
        (currentDraft.submitted === pending.submitted || (pending.submitted && !currentDraft.submitted)),
    );
    if (
      pending &&
      currentDraftMatchesPending &&
      JSON.stringify(value.responses[pending.id]?.selected) === JSON.stringify(pending.selected) &&
      value.responses[pending.id]?.submitted === pending.submitted
    )
      draft.discard(pending.id);
    pendingDraft.current = undefined;
    if (pendingCompletion.current) {
      pendingCompletion.current = false;
      if (allCorrect(value)) completion.report();
    }
  }
  async function updateResponse(id: string, updated: StudyCheckpointResponse) {
    const question = canonical.checkpoints.find((item) => item.id === id);
    if (!question) throw new Error('Missing canonical qualification checkpoint.');
    const signed = { ...updated, signature: studyCheckpointSignature(question) };
    const progress = 'progress' in saved.view ? saved.view.progress : undefined;
    if (!progress && saved.view.status === 'load-error') {
      draft.save(id, signed);
      return;
    }
    if (!progress || saved.view.status !== 'ready') {
      draft.save(id, signed);
      return;
    }
    const responses = {
      ...progress.responses,
      [id]: signed,
    };
    pendingCompletion.current = signed.submitted && allCorrect({ stepId, responses });
    // 保存完了前は未提出draftとして表示し、失敗時だけ提出済み入力を復元する。
    draft.save(id, signed.submitted ? { ...signed, submitted: false, pending: true } : signed);
    pendingDraft.current = { id, selected: signed.selected, submitted: signed.submitted };
    const stored = await saved.save({ stepId, responses }, !signed.submitted);
    if (stored) afterSave(stored);
    else if (signed.submitted) draft.save(id, signed);
  }
  async function retryCurrent() {
    const target = 'conflictTarget' in saved.view ? saved.view.conflictTarget : undefined;
    const id = questionId;
    if (!saved.retrySaveLatest) return false;
    const chosen = target ?? (id ? { operation: 'answer' as const, questionId: id } : undefined);
    if (!chosen) return false;
    const stored = await saved.retrySaveLatest(chosen);
    if (stored) afterSave(stored);
    return Boolean(stored);
  }
  function clearPending() {
    pendingCompletion.current = false;
    pendingDraft.current = undefined;
  }
  return { updateResponse, afterSave, clearPending, retryCurrent };
}
