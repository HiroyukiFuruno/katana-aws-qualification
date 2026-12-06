import { exportHistory, readHistory } from './history';

export function exportCourseHistory(courseIds: ReadonlySet<string>) {
  const current = readHistory().filter((attempt) => courseIds.has(attempt.questionId));
  if (current.length) exportHistory(current);
}
