import type { Locale } from '../locales';
import { useQualificationStepUrl } from './useQualificationStepUrl';

export function useQualificationStepNavigation(
  progressStepId: string | undefined,
  requestedStep: string | undefined,
  internalStep: { current: string | undefined },
  refreshVersion: number,
  locale: Locale,
  courseId: string,
  unitId: string,
) {
  useQualificationStepUrl(
    progressStepId,
    requestedStep,
    internalStep,
    refreshVersion,
    locale,
    courseId,
    unitId,
  );
}
