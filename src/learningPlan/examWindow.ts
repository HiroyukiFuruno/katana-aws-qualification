import type { Guide } from './planData';

export function planExamWindow(guide: Guide, finishOn: string) {
  const limits = (guide.availability ?? [])
    .flatMap(({ lastExamOn }) => (lastExamOn ? [lastExamOn] : []))
    .sort();
  const earliest = limits[0];
  const latest = limits.at(-1);
  if (!earliest || !latest || finishOn <= earliest) return 'within-published-dates';
  if (finishOn > latest) return 'after-all-dates';
  return 'outside-one-published-date';
}
