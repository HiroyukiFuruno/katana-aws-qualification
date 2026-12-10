import { describe, expect, test } from 'bun:test';
import type { LessonRecordAsset } from '../../src/fundamentals/delivery/recordAsset';
import { createCurrentCandidateMemberLessonRepository } from '../../src/fundamentals/state/currentCandidateMemberRepository';
import type { ProgressRpcClient } from '../../src/progress/types';

const asset: LessonRecordAsset = {
  checkpoints: [],
  contentHash: 'a'.repeat(64),
  contentVersion: 'review-v2',
  finalPolicy: {
    attemptScope: 'current-attempt-only',
    passCorrect: 0,
    questionCount: 0,
    ratio: 0,
  },
  finalQuestions: [],
  steps: [{ id: 'slide-1', kind: 'intro' }],
  unit: { id: 'fundamentals.repository-load', title: 'Repository load' },
};

function progress(revision: number) {
  return {
    completedSlideIds: ['slide-1'],
    completedCheckpointIds: [],
    furthestPlanPosition: 1,
    resumeStage: 'slide',
    resumeStepId: null,
    activeFinalSessionId: null,
    passedFinalSessionId: null,
    passedAt: null,
    revision,
  };
}

function candidate(version: string, revision: number) {
  return [
    {
      unitId: asset.unit.id,
      snapshot: {
        legacy: {
          sourceSnapshot: {
            byVersion: { [version]: progress(revision) },
          },
          finalSessions: {},
        },
      },
      revision,
    },
  ];
}

describe('current candidate member repository', () => {
  test('ensures a newly published version after a legacy-only load response', async () => {
    const calls: string[] = [];
    const client: ProgressRpcClient = {
      async rpc(name, args) {
        calls.push(name);
        if (name === 'initialize_learning_state') return 0;
        if (name === 'load_fundamentals_progress_current_candidate_for_unit') {
          expect(args).toEqual({ p_unit_id: asset.unit.id, p_expected_generation: 0 });
          return calls.filter((call) => call === name).length === 1
            ? candidate('review-v1', 3)
            : candidate(asset.contentVersion, 4);
        }
        if (name === 'ensure_fundamentals_progress_current_candidate_for_current_user') {
          return { revision: 4 };
        }
        throw new Error(`unexpected RPC: ${name}`);
      },
      async select() {
        throw new Error('unexpected select');
      },
    };

    const repository = createCurrentCandidateMemberLessonRepository({
      client,
      isCurrent: () => true,
    });
    await repository.initialize();
    const result = await repository.load(asset);

    expect(result.contentVersion).toBe(asset.contentVersion);
    expect(calls).toEqual([
      'initialize_learning_state',
      'load_fundamentals_progress_current_candidate_for_unit',
      'ensure_fundamentals_progress_current_candidate_for_current_user',
      'load_fundamentals_progress_current_candidate_for_unit',
    ]);
  });

  test('does not hide corruption when the requested version is already present', async () => {
    const calls: string[] = [];
    const client: ProgressRpcClient = {
      async rpc(name, args) {
        calls.push(name);
        if (name === 'initialize_learning_state') return 0;
        if (name === 'load_fundamentals_progress_current_candidate_for_unit') {
          expect(args).toEqual({ p_unit_id: asset.unit.id, p_expected_generation: 0 });
          return [
            {
              unitId: asset.unit.id,
              snapshot: {
                legacy: {
                  sourceSnapshot: {
                    byVersion: {
                      [asset.contentVersion]: { ...progress(3), completedSlideIds: ['unknown'] },
                    },
                  },
                  finalSessions: {},
                },
              },
              revision: 3,
            },
          ];
        }
        throw new Error(`unexpected RPC: ${name}`);
      },
      async select() {
        throw new Error('unexpected select');
      },
    };

    const repository = createCurrentCandidateMemberLessonRepository({
      client,
      isCurrent: () => true,
    });
    await repository.initialize();

    await expect(repository.load(asset)).rejects.toThrow(
      'A completed slide is outside the published plan.',
    );
    expect(calls).toEqual([
      'initialize_learning_state',
      'load_fundamentals_progress_current_candidate_for_unit',
    ]);
  });
});
