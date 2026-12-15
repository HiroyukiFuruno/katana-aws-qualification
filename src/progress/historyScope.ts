type QuestionIndexEntry = [string, string] | null;
type QuestionIndex = { schemaVersion: 1; questions: Record<string, QuestionIndexEntry> };
type Fetcher = (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;

function questionIdFromKey(key: string) {
  let parsed: unknown;
  try {
    parsed = JSON.parse(key);
  } catch {
    throw new Error('Learning question index is invalid');
  }
  if (
    !Array.isArray(parsed) ||
    parsed.length !== 2 ||
    typeof parsed[0] !== 'string' ||
    parsed[0].length === 0 ||
    !Number.isSafeInteger(parsed[1]) ||
    parsed[1] <= 0
  )
    throw new Error('Learning question index is invalid');
  return parsed[0];
}

function readIndex(value: unknown): QuestionIndex {
  if (
    !value ||
    typeof value !== 'object' ||
    Array.isArray(value) ||
    !('schemaVersion' in value) ||
    value.schemaVersion !== 1 ||
    !('questions' in value) ||
    !value.questions ||
    typeof value.questions !== 'object' ||
    Array.isArray(value.questions)
  )
    throw new Error('Learning question index is invalid');
  return value as QuestionIndex;
}

/** 公開問題の境界をindexで固定し、所属不明のnull項目は安全側で含める。 */
export async function loadHistoryQuestionIds(
  certificationId: string,
  fetcher: Fetcher = fetch,
): Promise<ReadonlySet<string>> {
  const response = await fetcher('/learning-question-index.v1.json', { cache: 'no-cache' });
  if (!response.ok) throw new Error('Learning question index could not be loaded');
  const index = readIndex(await response.json());
  const ids = new Set<string>();
  for (const [key, entry] of Object.entries(index.questions)) {
    const id = questionIdFromKey(key);
    if (
      entry !== null &&
      (!Array.isArray(entry) || entry.length !== 2 || entry.some((part) => typeof part !== 'string'))
    ) {
      throw new Error('Learning question index is invalid');
    }
    if (entry === null || entry[0] === certificationId) ids.add(id);
  }
  if (ids.size === 0) throw new Error('Learning question index has no course questions');
  return ids;
}
