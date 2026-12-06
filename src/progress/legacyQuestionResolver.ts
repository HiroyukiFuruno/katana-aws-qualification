import compatibilityQuestions from '../fundamentals/delivery/compatibilityQuestionAssets.json' with {
  type: 'json',
};
import { legacyFullLesson } from '../fundamentals/delivery/legacyFullAsset';
import { legacyQuestionLocation } from '../fundamentals/delivery/legacyRecordAsset';
import type { Locale } from '../locales';
import type { Question } from '../questions';

type Fetcher = (input: RequestInfo | URL) => Promise<Response>;

export function createLegacyQuestionResolver(fetcher: Fetcher, locale?: Locale) {
  const questions = new Map<string, Promise<Question | undefined>>();
  return (questionId: string, revision: number) => {
    const key = `${questionId}\u0000${revision}\u0000${locale ?? 'ja'}`;
    const existing = questions.get(key);
    if (existing) return existing;
    const pending = (async () => {
      const compatibilityQuestion = compatibilityQuestions.find(
        (question) => question.id === questionId && question.revision === revision,
      );
      if (compatibilityQuestion && (!locale || locale === 'ja')) {
        return compatibilityQuestion as Question;
      }
      const location = legacyQuestionLocation(questionId, revision);
      if (!location) return undefined;
      const asset = await legacyFullLesson(
        location.unitId,
        location.contentVersion,
        locale ?? 'ja',
        fetcher,
      );
      const question = asset?.checkpoints
        .concat(asset.finalQuestions)
        .find((candidate) => candidate.id === questionId && candidate.revision === revision);
      return question as Question | undefined;
    })();
    questions.set(key, pending);
    void pending.catch(() => {
      if (questions.get(key) === pending) questions.delete(key);
    });
    return pending;
  };
}
