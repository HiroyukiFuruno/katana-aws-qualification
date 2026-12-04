import type { MutableRefObject } from 'react';
import type {
  QualificationConflictTarget,
  QualificationProgressView,
} from './qualificationProgressTypes';

export function storedConflictTarget(
  pending: MutableRefObject<QualificationConflictTarget | undefined>,
  current: MutableRefObject<QualificationProgressView>,
  fallback: string,
): QualificationConflictTarget {
  return (
    pending.current ??
    ('conflictTarget' in current.current && current.current.conflictTarget
      ? current.current.conflictTarget
      : { operation: 'position', reachedId: fallback })
  );
}
