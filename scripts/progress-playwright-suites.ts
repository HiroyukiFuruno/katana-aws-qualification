export type ProgressPlaywrightSuite = {
  args: string[];
  environment: Record<string, string | undefined>;
};

export const normalProgressEnvironment = {
  KAQ_PROGRESS_FIXTURE: '',
  KAQ_PROGRESS_RUN: 'normal',
  KAQ_PROGRESS_ARTIFACTS: 'test-results/progress/normal-artifacts',
};

export function classifyProgressArgs(args: string[]) {
  const shardIndex = args.indexOf('--shard');
  const shard =
    args.find((argument) => argument.startsWith('--shard='))?.slice('--shard='.length) ??
    (shardIndex >= 0 ? args[shardIndex + 1] : undefined);
  const shardOnly =
    (args.length === 1 && args[0].startsWith('--shard=')) ||
    (args.length === 2 && args[0] === '--shard');
  return {
    shard,
    shouldRunFixtures: args.length === 0 || shardOnly,
  };
}

export function fixturePlaywrightSuites(): ProgressPlaywrightSuite[] {
  return [
    {
      args: [
        'test/progress/fundamentals-archived-index-missing.pw.ts',
        'test/progress/fundamentals-member-archived-index-missing.pw.ts',
      ],
      environment: {
        KAQ_PROGRESS_FIXTURE: 'archived-index-missing',
        KAQ_PROGRESS_RUN: '',
        KAQ_PROGRESS_ARTIFACTS: 'test-results/progress/archived-index-missing-artifacts',
      },
    },
    {
      args: ['test/progress/fundamentals-archived-record-corrupt.pw.ts'],
      environment: {
        KAQ_PROGRESS_FIXTURE: 'archived-record-corrupt',
        KAQ_PROGRESS_RUN: '',
        KAQ_PROGRESS_ARTIFACTS: 'test-results/progress/archived-record-corrupt-artifacts',
      },
    },
  ];
}

export function progressEnvironmentForArgs(args: string[]) {
  const suite = fixturePlaywrightSuites().find((candidate) =>
    candidate.args.some((path) => args.includes(path)),
  );
  return suite?.environment ?? normalProgressEnvironment;
}
