import { useEffect, useRef } from 'react';
import { qualificationSlideHref } from './routes';

export function useQualificationStepUrl(
  progressStepId: string | undefined,
  requestedStep: string | undefined,
  internalStep: { current: string | undefined },
  refreshVersion: number,
  locale: Parameters<typeof qualificationSlideHref>[0],
  courseId: string,
  unitId: string,
) {
  const lastRefreshVersion = useRef(0);
  useEffect(() => {
    if (refreshVersion === lastRefreshVersion.current) return;
    lastRefreshVersion.current = refreshVersion;
    if (
      !refreshVersion ||
      !progressStepId ||
      internalStep.current !== requestedStep ||
      requestedStep === progressStepId
    )
      return;
    internalStep.current = progressStepId;
    history.replaceState(null, '', qualificationSlideHref(locale, courseId, unitId, progressStepId));
  }, [progressStepId, requestedStep, internalStep, refreshVersion, locale, courseId, unitId]);
}
