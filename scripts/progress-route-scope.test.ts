import { expect, test } from 'bun:test';
import { appliedSlidePages, appliedStudyPages } from '../src/applied/routes';
import { serviceLessonPages, serviceLessonSlidePages } from '../src/applied/serviceLessons/routes';
import { localePath } from '../src/locales';
import {
  qualificationLearningPages,
  qualificationSlidePages,
} from '../src/qualificationLearning/routes';
import { routeNeedsMemberHistory } from '../src/SiteProviders';

test('member history is not fetched for dedicated dashboard and public lesson routes', () => {
  expect(routeNeedsMemberHistory(localePath('ja', 'dashboard'))).toBe(false);
  expect(routeNeedsMemberHistory(localePath('ja', 'study/fundamentals'))).toBe(false);
  expect(routeNeedsMemberHistory(localePath('ja', ''))).toBe(false);
  expect(routeNeedsMemberHistory(localePath('ja', 'study/questions'))).toBe(false);
  expect(routeNeedsMemberHistory(localePath('ja', 'study/exams'))).toBe(false);
  expect(routeNeedsMemberHistory(localePath('ja', 'assessment'))).toBe(false);
  expect(routeNeedsMemberHistory(localePath('ja', 'privacy'))).toBe(false);
  expect(routeNeedsMemberHistory(localePath('ja', 'terms'))).toBe(false);
  expect(routeNeedsMemberHistory('/ja/unknown-page/')).toBe(false);
  expect(routeNeedsMemberHistory(localePath('ja', 'study/saa-c03/learn'))).toBe(false);
  expect(routeNeedsMemberHistory(localePath('ja', 'study/saa-c03'), '?mode=study')).toBe(true);
  for (const page of [
    ...appliedStudyPages,
    ...appliedSlidePages,
    ...serviceLessonPages,
    ...serviceLessonSlidePages,
    ...qualificationLearningPages,
    ...qualificationSlidePages,
  ]) {
    expect(routeNeedsMemberHistory(localePath('ja', page))).toBe(false);
  }
});
