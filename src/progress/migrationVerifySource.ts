import { normalizeCertificationId } from '../certificationAliases';
import { sameStrings } from './migrationCodec';
import { loadAttemptsByIds, type MigrationContext } from './migrationContext';
import { isCanonicalExamId, isCompletedExamCache } from './migrationDraftUpload';
import { draft, incorrectCookie, profile } from './migrationLegacy';
import type { LegacyPreviewSource } from './migrationTypes';
import { hasImportedDraft, hasImportedEvents, type ImportedEvent } from './migrationVerification';
export async function verify(
  context: MigrationContext,
  source: LegacyPreviewSource,
  expected: readonly ImportedEvent[],
) {
  const raw = source.raw;
  if (raw === null) return false;
  if (source.sourceName === 'profile-local-storage') {
    const saved = profile(raw);
    const remote = await context.repository.loadProfile();
    return (
      !!saved &&
      sameStrings([...new Set(saved.earned.map(normalizeCertificationId))], remote.profile.earned) &&
      JSON.stringify(Object.entries(saved.answers).sort()) ===
        JSON.stringify(Object.entries(remote.profile.answers).sort())
    );
  }
  if (source.sourceName === 'exam-draft-local-storage') {
    const saved = draft(raw);
    if (saved && !isCanonicalExamId(saved.id)) return false;
    if (saved) {
      const details = await Promise.all(
        saved.order.map(async (key) => {
          const value = JSON.parse(key) as [string, number];
          return context.input.resolveQuestion(value[0], value[1]);
        }),
      );
      if (details.every((item): item is NonNullable<typeof item> => item !== undefined))
        if (await isCompletedExamCache(context, saved, details)) return true;
    }
    return (
      !!saved &&
      hasImportedDraft(
        saved,
        await context.select<
          {
            exam_id: string;
            deadline_at: string;
            position: number;
            question_order: { question_id: string; question_revision: number }[];
            certification_id: string;
            source_version: string;
            state: string;
          }[]
        >('exam_sessions', { exam_id: `eq.${saved.id}` }),
        await context.select<
          {
            exam_id: string;
            question_key: string;
            selected: string[];
            flagged: boolean;
            duration_ms: number;
            selected_at: string | null;
          }[]
        >('exam_responses', { exam_id: `eq.${saved.id}` }),
      )
    );
  }
  if (source.sourceName === 'wrong-cookie-v1' || source.sourceName === 'wrong-index-local-storage') {
    const ids = incorrectCookie(raw);
    if (!ids) return false;
    const reconstructed = new Set(
      (await loadAttemptsByIds(context, 'question_id', ids))
        .filter((attempt) => !attempt.isCorrect)
        .map((attempt) => attempt.questionId),
    );
    return ids.every((id) => reconstructed.has(id));
  }
  if (!expected.length) return true;
  return hasImportedEvents(
    await loadAttemptsByIds(
      context,
      'event_id',
      expected.map((item) => item.eventId),
    ),
    expected,
  );
}
