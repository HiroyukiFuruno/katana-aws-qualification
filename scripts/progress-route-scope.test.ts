import { expect, test } from 'bun:test';
import { routeNeedsMemberHistory } from '../src/SiteProviders';
import { localePath } from '../src/locales';

test('member history is not fetched for dedicated dashboard and public lesson routes', () => {
  expect(routeNeedsMemberHistory(localePath('ja', 'dashboard'))).toBe(false);
  expect(routeNeedsMemberHistory(localePath('ja', 'study/fundamentals'))).toBe(false);
  expect(routeNeedsMemberHistory(localePath('ja', ''))).toBe(false);
  expect(routeNeedsMemberHistory(localePath('ja', 'study/questions'))).toBe(true);
  expect(routeNeedsMemberHistory(localePath('ja', 'assessment'))).toBe(true);
  expect(routeNeedsMemberHistory(localePath('ja', 'study/saa-c03'), '?mode=study')).toBe(true);
});
