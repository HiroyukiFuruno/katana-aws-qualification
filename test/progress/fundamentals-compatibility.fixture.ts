import type { LessonRecordAsset } from '../../src/fundamentals/delivery/recordAsset';
import { initialGuestLesson } from '../../src/fundamentals/state/guestInitial';
import { recordGuestLessonStep } from '../../src/fundamentals/state/guestStep';

export function preparation(asset: LessonRecordAsset, questionId: string, includeTarget: boolean) {
  const limit = asset.steps.findIndex((step) => step.assessmentId === questionId);
  if (limit < 0) throw new Error('Missing checkpoint reference');
  return asset.steps.slice(0, limit + Number(includeTarget)).map((step) => {
    const question = asset.checkpoints.find((item) => item.id === step.assessmentId);
    return { step, selected: question?.correct, receiptId: crypto.randomUUID() };
  });
}

export function savedGuestSource(asset: LessonRecordAsset, questionId: string, includeTarget: boolean) {
  const answeredAt = new Date().toISOString();
  return preparation(asset, questionId, includeTarget).reduce(
    (source, { step, selected, receiptId }) => {
      const answer = selected && { selected, receiptId, answeredAt, durationMs: 20 };
      return recordGuestLessonStep(source, asset, step.id, answer).source;
    },
    initialGuestLesson(asset),
  );
}
