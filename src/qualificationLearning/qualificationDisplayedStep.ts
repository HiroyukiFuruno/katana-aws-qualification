export function qualificationDisplayedStep(
  refreshVersion: number,
  navigationVersion: number,
  requestedStep: string | undefined,
  internalStep: string | undefined,
  localStep: string | undefined,
) {
  const local =
    refreshVersion === navigationVersion &&
    (requestedStep === undefined || requestedStep === internalStep)
      ? localStep
      : undefined;
  return (
    local ??
    (refreshVersion !== navigationVersion && requestedStep === internalStep ? undefined : requestedStep)
  );
}
