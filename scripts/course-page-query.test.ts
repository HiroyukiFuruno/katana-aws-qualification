import { expect, test } from 'bun:test';
import { coursePageFromSearch, coursePageSearch } from '../src/coursePageQuery';

test('course tab query keeps unrelated parameters and preserves interactive study mode', () => {
  expect(coursePageSearch('?ref=dashboard&mode=exam', 'study')).toBe('?ref=dashboard&mode=study');
  expect(coursePageSearch('?ref=dashboard', 'review')).toBe('?ref=dashboard&mode=review');
});

test('course tab query reads supported modes and falls back to study', () => {
  expect(coursePageFromSearch('?mode=exam')).toBe('exam');
  expect(coursePageFromSearch('?mode=review')).toBe('review');
  expect(coursePageFromSearch('?mode=settings')).toBe('settings');
  expect(coursePageFromSearch('?mode=study')).toBe('study');
  expect(coursePageFromSearch('?mode=invalid')).toBe('study');
});
