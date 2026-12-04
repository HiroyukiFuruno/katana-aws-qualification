import { describe, expect, test } from 'bun:test';
import {
  shouldApplyQualificationRecordRefresh,
  shouldApplyQualificationRefresh,
  shouldContinueQualificationRefresh,
  shouldQueueQualificationRefresh,
  shouldStartQualificationRefresh,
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

  test('does not let an existing refresh block a concurrent answer save', () => {
    expect(shouldStartQualificationRefresh(false, true)).toBe(true);
    expect(shouldStartQualificationRefresh(true, true)).toBe(false);
  });

  test('does not apply a load older than a save completed during the load', () => {
    expect(shouldApplyQualificationRecordRefresh(3, 3, () => true, 4, 4)).toBe(true);
    expect(shouldApplyQualificationRecordRefresh(3, 3, () => true, 3, 4)).toBe(false);
  });

  test('does not continue an obsolete refresh after releasing its loading state', () => {
    expect(shouldContinueQualificationRefresh(3, 3)).toBe(true);
    expect(shouldContinueQualificationRefresh(4, 3)).toBe(false);
  });
});
