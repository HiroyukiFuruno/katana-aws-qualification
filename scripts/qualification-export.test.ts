import { describe, expect, test } from 'bun:test';
import { type BrowserStorage, setGuestProgressConsent } from '../src/progress/guest.ts';
import { studyCheckpointSignature } from '../src/qualificationLearning/progressCodec.ts';
import {
  exportQualificationProgress,
  type QualificationJapaneseResolver,
} from '../src/qualificationLearning/qualificationExport.ts';

const question = {
  id: 'q-1',
  prompt: 'どの境界を保護しますか？',
  choices: [
    { id: 'public', text: '公開', explanation: 'なし' },
    { id: 'auth', text: '認証', explanation: 'あり' },
  ],
  correct: ['auth'],
};
const unit = {
  checkpoints: [question],
  sections: [{ id: 'intro', title: '', paragraphs: [''], sources: [] }],
};
const resolver: QualificationJapaneseResolver = () => ({ unit, stepIds: ['intro', 'check/q-1'] });
const progress = {
  stepId: 'check/q-1',
  responses: {
    'q-1': {
      selected: ['auth'],
      submitted: true,
      signature: studyCheckpointSignature(question),
    },
  },
};
const guestExport = (storage: BrowserStorage, isCurrent = () => true) =>
  exportQualificationProgress({ owner: 'guest', storage, isCurrent, resolveJapanese: resolver });

function storage(initial: Record<string, string> = {}): BrowserStorage {
  const values = new Map(Object.entries(initial));
  return {
    get length() {
      return values.size;
    },
    key(index) {
      return [...values.keys()][index] ?? null;
    },
    getItem(key) {
      return values.get(key) ?? null;
    },
    setItem(key, value) {
      values.set(key, value);
    },
    removeItem(key) {
      values.delete(key);
    },
  };
}

describe('qualification progress export', () => {
  test('guest exports all persisted units only after storage consent', async () => {
    const browser = storage({
      'katana.qualification-progress.v1.saa-c03.secure-architecture': JSON.stringify({
        revision: 2,
        progress,
      }),
    });
    const denied = await guestExport(browser);
    expect(denied).toEqual({ text: '', count: 0 });
    setGuestProgressConsent(browser, true);
    browser.setItem(
      'katana.qualification-progress.v1.saa-c03.secure-architecture',
      JSON.stringify({
        revision: 2,
        progress: {
          ...progress,
          token: 'secret',
          responses: {
            'q-1': { ...progress.responses['q-1'], token: 'secret' },
            legacy_question_id: { ...progress.responses['q-1'], selected: ['retired-choice'] },
          },
        },
      }),
    );
    const exported = await guestExport(browser);
    expect(exported.count).toBe(1);
    expect(exported.text).toContain('"schema":"kaq.qualification-progress"');
    expect(exported.text).toContain('"stepId":"check/q-1"');
    expect(exported.text).toContain('legacy_question_id');
    expect(exported.text).not.toMatch(/secret|"token"/);
  });
  test('member uses the generation-guarded RPC and does not leak identity or receipts', async () => {
    const calls: unknown[] = [];
    const result = await exportQualificationProgress({
      owner: 'member',
      expectedGeneration: 7,
      isCurrent: () => true,
      resolveJapanese: resolver,
      client: {
        rpc: async (name, args) => {
          calls.push([name, args]);
          return [
            {
              courseId: 'saa-c03',
              unitId: 'secure-architecture',
              revision: 3,
              progress: {
                reached: ['checkpoint:q-1'],
                answers: { 'q-1': { ...progress.responses['q-1'], revision: 2 } },
              },
            },
          ] as never;
        },
        select: async () => [] as never,
      },
    });
    expect(calls).toEqual([['export_qualification_progress', { p_expected_generation: 7 }]]);
    expect(JSON.parse(result.text).progress.answers['q-1'].revision).toBe(2);
    expect(JSON.parse(result.text).progress.reached).toEqual(['checkpoint:q-1']);
    expect(result.text).not.toContain('secret');
    expect(result.text).not.toMatch(/user_id|receipt/);
  });

  test('rejects corrupted, stale, unknown-choice, and changed-owner records', async () => {
    const bad = storage({
      'katana.qualification-progress.v1.saa-c03.secure-architecture': JSON.stringify({
        revision: 1,
        progress: {
          ...progress,
          responses: { 'q-1': { ...progress.responses['q-1'], signature: 'broken' } },
        },
      }),
    });
    setGuestProgressConsent(bad, true);
    await expect(guestExport(bad)).rejects.toThrow();
    const changed = storage();
    setGuestProgressConsent(changed, true);
    await expect(guestExport(changed, () => false)).rejects.toThrow('owner');
  });
});
