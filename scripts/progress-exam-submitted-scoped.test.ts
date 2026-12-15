import { expect, test } from 'bun:test';
import { createMemberExamRepository } from '../src/progress/examRepository';
import type { ProgressRpcClient } from '../src/progress/types';

test('submitted exam uses a scoped server selection and reads only its responses', async () => {
  const reads: string[] = [];
  const client: ProgressRpcClient = {
    async rpc<T>(name: string, args: Record<string, unknown>) {
      if (name === 'read_learning_clock') return '2026-11-20T00:00:00Z' as T;
      expect(name).toBe('load_latest_submitted_exam_v2');
      expect(args).toEqual({ p_certification_id: 'saa-c03', p_expected_generation: 3 });
      return [
        {
          exam_id: 'latest',
          certification_id: 'saa-c03',
          state: 'submitted',
          deadline_at: '2026-11-20T01:00:00Z',
          position: 0,
          revision: 1,
          question_order: [{ question_id: 'q', question_revision: 1 }],
        },
      ] as T;
    },
    async select<T>(table: string, filters?: Record<string, string>) {
      reads.push(table);
      expect(filters).toEqual({ exam_id: 'eq.latest' });
      return [] as T;
    },
  };
  const repository = createMemberExamRepository(
    client,
    () => 3,
    () => true,
  );
  expect(await repository.loadSubmitted('saa-c03')).toMatchObject({ id: 'latest', submitted: true });
  expect(reads).toEqual(['exam_responses']);
});
