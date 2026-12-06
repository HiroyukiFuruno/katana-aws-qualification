import { legacyRecordAssets } from '../src/fundamentals/delivery/legacyRecordData';
import type { LessonRecordAsset } from '../src/fundamentals/delivery/recordAsset';
import { createCandidateRpcClient, rpc } from './current-candidate-test-shared';
import type { ProgressRpcClient } from '../src/progress/types';

export const userId = '61616161-6161-4616-8616-616161616161';
export const draftSessionId = '62626262-6262-4626-8626-626262626262';
export const secondDraftSessionId = '66666666-6666-4666-8666-666666666666';
export const otherUserId = '67676767-6767-4676-8676-676767676767';
export const currentVersion = 'c'.repeat(64);
export const asset = legacyRecordAssets.assets[0] as LessonRecordAsset;
export const checkpointStep = asset.steps.find((step) => step.kind === 'checkpoint');
if (!checkpointStep?.assessmentId) throw new Error('Historical checkpoint step is missing.');
export const checkpoint = asset.checkpoints.find(
  (question) => question.id === checkpointStep.assessmentId,
);
if (!checkpoint) throw new Error('Historical checkpoint question is missing.');

export const client: ProgressRpcClient = {
  ...createCandidateRpcClient(),
  rpc: <T>(name: string, args: Record<string, unknown>) => rpc<T>(name, args, userId),
};

export function sql(value: unknown) {
  return `'${String(value).replaceAll("'", "''")}'`;
}

export const plan = asset.steps
  .filter((step) => step.kind !== 'final')
  .map((step, position) => {
    if (step.kind !== 'checkpoint') return { position, kind: 'slide', id: step.id, required: true };
    const question = asset.checkpoints.find((item) => item.id === step.assessmentId);
    if (!question) throw new Error(`Historical checkpoint is missing: ${step.id}`);
    return {
      position,
      kind: 'checkpoint',
      id: step.id,
      required: true,
      question: {
        questionId: question.id,
        revision: question.revision,
        sourceVersion: question.version,
        category: question.category,
        selectionPolarity: question.selectionPolarity,
        requiredChoices: question.requiredChoices,
        explanationRef: `checkpoint:${question.id}`,
        choiceIds: question.choices.map((choice) => choice.id),
        correctChoiceIds: question.correct,
      },
    };
  });

export const finalQuestions = asset.finalQuestions.map((question, position) => ({
  position,
  questionId: question.id,
  revision: question.revision,
  sourceVersion: question.version,
  category: question.category,
  selectionPolarity: question.selectionPolarity,
  requiredChoices: question.requiredChoices,
  choiceIds: question.choices.map((choice) => choice.id),
  correctChoiceIds: question.correct,
}));

export const completedSlideIds = asset.steps
  .filter((step) => step.kind !== 'checkpoint' && step.kind !== 'final')
  .map((step) => step.id);
export const completedCheckpointIds = asset.steps
  .filter((step) => step.kind === 'checkpoint')
  .map((step) => step.id);
