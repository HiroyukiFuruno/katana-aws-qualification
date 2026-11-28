import type { Attempt } from './attempts';
import { downloadFile } from './downloadFile';

export function exportHistory(history: Attempt[]) {
  const data = history.map((attempt) => JSON.stringify(attempt)).join('\n');
  downloadFile(`${data}\n`, 'saa-study-history.jsonl', 'application/x-ndjson');
}
