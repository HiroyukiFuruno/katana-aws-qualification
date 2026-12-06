import { startGuestLessonFinal } from '../src/fundamentals/state/guestFinal';
import { sourceWithReceipts } from './fundamentals-import-fixture';
import { lessonAsset } from './fundamentals-state-fixture';

export function activeSource() {
  return startGuestLessonFinal(
    sourceWithReceipts(),
    lessonAsset,
    '73000000-0000-4000-8000-000000000001',
    '2026-11-20T11:00:00Z',
  );
}
