import type { Page } from '@playwright/test';

type Input = {
  key: string;
  origin: string;
  userId: string;
  q1?: string;
  q2?: string;
};
type Mode = 'prepare' | 'seed-q2' | 'snapshot';

export async function evaluateQualificationProgress(page: Page, input: Input, mode: Mode) {
  return page.evaluate(
    async ({ input, mode }) => {
      const { createAuthClient } = await import('/src/auth/client.ts');
      const { createProgressApi } = await import('/src/progress/api.ts');
      const { MemberQualificationProgress } = await import(
        '/src/qualificationLearning/memberProgress.ts'
      );
      const auth = createAuthClient({ key: input.key, url: input.origin });
      const client = createProgressApi(
        { key: input.key, url: input.origin },
        async () => {
          const { data, error } = await auth.getSession();
          if (error || !data.session) throw error ?? new Error('Missing session.');
          return data.session.access_token;
        },
        () => true,
      );
      const progress = new MemberQualificationProgress({
        client,
        storage: localStorage,
        userId: input.userId,
        isCurrent: () => true,
      });
      await progress.initialize();
      if (mode === 'prepare') {
        await progress.load('saa-c03', 'secure-architecture');
        (
          globalThis as typeof globalThis & { __kaqQualificationProgress?: typeof progress }
        ).__kaqQualificationProgress = progress;
      }
      if (mode === 'seed-q2') {
        if (!input.q2) throw new Error('Missing q2 signature.');
        await progress.saveAnswer(
          'saa-c03',
          'secure-architecture',
          'saa-secure-2',
          ['a'],
          false,
          input.q2,
          0,
        );
        return undefined;
      }
      if (mode === 'prepare') {
        const { studyCheckpointSignature } = await import('/src/qualificationLearning/progressCodec.ts');
        const content = (
          await import('/src/qualificationLearning/content/saa-c03/ja/secure-architecture.json')
        ).default;
        const questions = new Map(content.checkpoints.map((question) => [question.id, question]));
        const signature = (id: string) => {
          const question = questions.get(id);
          if (!question) throw new Error(`Missing checkpoint ${id}`);
          return studyCheckpointSignature(question);
        };
        return { q1: signature('saa-secure-1'), q2: signature('saa-secure-2') };
      }
      const prepared = (
        globalThis as typeof globalThis & { __kaqQualificationProgress?: typeof progress }
      ).__kaqQualificationProgress;
      if (!prepared) throw new Error('Missing prepared qualification progress.');
      if (!input.q1 || !input.q2) throw new Error('Missing snapshot signatures.');
      let code: string | null = null;
      await prepared
        .save(
          'saa-c03',
          'secure-architecture',
          {
            stepId: '',
            responses: {
              'saa-secure-1': { selected: ['b'], submitted: false, signature: input.q1 },
              'saa-secure-2': { selected: ['a'], submitted: false, signature: input.q2 },
            },
          },
          0,
        )
        .catch((error: unknown) => {
          code =
            error && typeof error === 'object' && 'code' in error && typeof error.code === 'string'
              ? error.code
              : null;
        });
      const pending = await prepared.pending();
      const recovered = await prepared.load('saa-c03', 'secure-architecture');
      return {
        code,
        pending: pending.map((item) => (item.operation === 'answer' ? item.questionId : item.reachedId)),
        conflict: recovered.pendingConflict,
        savedQ1: recovered.progress.answers['saa-secure-1']?.selected,
      };
    },
    { input, mode },
  );
}
