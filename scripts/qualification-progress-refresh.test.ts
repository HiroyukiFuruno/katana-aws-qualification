import { describe, expect, test } from 'bun:test';
import {
  shouldApplyQualificationRefresh,
  shouldQueueQualificationRefresh,
} from '../src/qualificationLearning/useQualificationProgressRefresh';

describe('qualification progress refresh guard', () => {
  test('does not apply a response after local editing starts', () => {
    let dirty = false;
    const canRefresh = () => !dirty;
    expect(shouldApplyQualificationRefresh(3, 3, canRefresh)).toBe(true);
    dirty = true;
    expect(shouldApplyQualificationRefresh(3, 3, canRefresh)).toBe(false);
  });

  test('does not apply a response from an obsolete load', () => {
    expect(shouldApplyQualificationRefresh(4, 3, () => true)).toBe(false);
  });

  test('queues a busy refresh only while the view is still refreshable', () => {
    expect(shouldQueueQualificationRefresh(true, true)).toBe(true);
    expect(shouldQueueQualificationRefresh(true, false)).toBe(false);
    expect(shouldQueueQualificationRefresh(false, true)).toBe(false);
  });
});
