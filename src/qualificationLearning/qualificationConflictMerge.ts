import type { QualificationProgress } from './progressCodec';
import type { QualificationConflictTarget } from './qualificationProgressTypes';

export function mergeConflictAnswer(
  base: QualificationProgress,
  local: QualificationProgress,
  target: QualificationConflictTarget,
) {
  if (target.operation !== 'answer') return { ...base, stepId: local.stepId };
  const responses = { ...base.responses };
  if (local.responses[target.questionId])
    responses[target.questionId] = local.responses[target.questionId];
  else delete responses[target.questionId];
  return { ...base, responses };
}
