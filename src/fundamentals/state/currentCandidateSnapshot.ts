import type { LessonRecordAsset } from '../delivery/recordAsset';
import { object } from './codecPrimitives';
import { readLessonSnapshot } from './snapshotCodec';
import type { LessonSnapshot } from './types';

export function readCurrentCandidateSnapshot(
  raw: unknown,
  asset: LessonRecordAsset,
): LessonSnapshot | undefined {
  const rows = Array.isArray(raw) ? raw : [raw];
  const row = rows
    .map((value) => object(value, 'current candidate row'))
    .find((value) => value.unitId === asset.unit.id);
  if (!row) return undefined;
  // 並行期間に旧RPCが後からcommitした場合は、旧正本へ安全に戻す。
  if (row.status === 'legacy_changed') return undefined;
  const snapshot = object(row.snapshot, 'current candidate snapshot');
  const legacy = object(snapshot.legacy, 'current candidate legacy');
  const source = object(legacy.sourceSnapshot, 'current candidate source');
  const versions = object(source.byVersion, 'current candidate versions');
  const sourceProgress = object(versions[asset.contentVersion], 'current candidate progress');
  const finalRows = object(legacy.finalSessions, 'current candidate sessions');
  const sessions = Object.entries(finalRows)
    .filter(
      ([, value]) => object(value, 'current candidate session').contentVersion === asset.contentVersion,
    )
    .map(([sessionId, value]) => {
      const session = object(value, 'current candidate session');
      const rawResponses = object(session.responses, 'current candidate responses');
      const responses: Record<string, unknown> = {};
      for (const [key, value] of Object.entries(rawResponses)) {
        const position = /^\d+$/.test(key)
          ? Number(key)
          : asset.finalQuestions.findIndex((question) => question.id === key);
        const question = asset.finalQuestions[position];
        if (!question) continue;
        const response = object(value, 'current candidate response');
        responses[String(position)] = {
          questionRef: {
            questionId: question.id,
            revision: question.revision,
            sourceVersion: question.version,
          },
          selected: response.selected,
          selectedAt: response.selectedAt ?? session.startedAt,
          durationMs: response.durationMs ?? 0,
        };
      }
      return {
        sessionId,
        position: session.position,
        state: session.state,
        responses,
        score: session.score ?? null,
        requiredScore: session.requiredScore,
        passed: session.passed ?? null,
        submittedAt: session.submittedAt ?? null,
        revision: session.revision,
      };
    });
  const snapshotValue: Record<string, unknown> = {
    unitId: asset.unit.id,
    contentVersion: asset.contentVersion,
    // CASの正本は外側のcandidate行。バックフィル後に旧進捗のrevisionが
    // 異なっていても、次の要求のexpected revisionには使わない。
    progress: { ...sourceProgress, revision: row.revision },
    sessions,
  };
  if (row.checkpointResult !== undefined) snapshotValue.checkpointResult = row.checkpointResult;
  return readLessonSnapshot(snapshotValue, asset);
}

export function isCurrentCandidateVersionMissing(raw: unknown, asset: LessonRecordAsset): boolean {
  const rows = Array.isArray(raw) ? raw : [raw];
  const row = rows.find(
    (value): value is Record<string, unknown> =>
      value !== null &&
      typeof value === 'object' &&
      !Array.isArray(value) &&
      value.unitId === asset.unit.id,
  );
  const snapshot = row?.snapshot;
  const snapshotRecord =
    snapshot !== null && typeof snapshot === 'object' && !Array.isArray(snapshot)
      ? (snapshot as Record<string, unknown>)
      : undefined;
  const legacy = snapshotRecord?.legacy;
  const legacyRecord =
    legacy !== null && typeof legacy === 'object' && !Array.isArray(legacy)
      ? (legacy as Record<string, unknown>)
      : undefined;
  const source = legacyRecord?.sourceSnapshot;
  const sourceRecord =
    source !== null && typeof source === 'object' && !Array.isArray(source)
      ? (source as Record<string, unknown>)
      : undefined;
  const versions = sourceRecord?.byVersion;
  return (
    versions !== null &&
    typeof versions === 'object' &&
    !Array.isArray(versions) &&
    !Object.hasOwn(versions, asset.contentVersion)
  );
}
