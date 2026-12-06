import sources from './completion-sources.json';
import type { PlanActivityKind } from './planActualAlignment';

const lessons: Record<string, Record<string, string>> = sources.lessons;
const legacyLessons: Record<
  string,
  Record<string, { current: string; previous: readonly string[] }>
> = sources.legacyLessons;
const legacyApplied: Record<string, { current: string; previous: readonly string[] }> =
  sources.legacyApplied;
const applied: Record<string, { completionVersion: string; certificationIds: string[] }> =
  sources.applied;

export type PlanCompletion = {
  certificationId: string;
  kind: 'lesson' | 'applied';
  activityId: string;
  completionVersion: string;
};

export function planCompletionVersion(
  certificationId: string,
  kind: PlanActivityKind,
  activityId: string,
) {
  if (kind === 'lesson') return lessons[certificationId]?.[activityId];
  if (kind === 'applied' && applied[activityId]?.certificationIds.includes(certificationId))
    return applied[activityId].completionVersion;
  return undefined;
}

export function planCompletionVersions(
  certificationId: string,
  kind: PlanActivityKind,
  activityId: string,
) {
  const current = planCompletionVersion(certificationId, kind, activityId);
  if (!current) return [];
  return compatibleCompletionVersions(
    current,
    kind === 'lesson' ? legacyLessons[certificationId]?.[activityId] : legacyApplied[activityId],
  );
}

export function compatibleCompletionVersions(
  current: string | undefined,
  alias: { current: string; previous: readonly string[] } | undefined,
) {
  if (!current) return [];
  return [current, ...(alias?.current === current ? alias.previous : [])];
}

export function planCompletions(kind: PlanCompletion['kind'], activityId: string, cert?: string) {
  const certifications =
    kind === 'lesson' ? (cert ? [cert] : []) : (applied[activityId]?.certificationIds ?? []);
  return certifications.flatMap((certificationId): PlanCompletion[] => {
    const completionVersion = planCompletionVersion(certificationId, kind, activityId);
    return completionVersion ? [{ certificationId, kind, activityId, completionVersion }] : [];
  });
}
