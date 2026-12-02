import { serviceLessonSlidePages } from './applied/serviceLessons/routes';
import { isPrivateLessonPage } from './fundamentals/delivery/routePages';
import { qualificationSlidePages } from './qualificationLearning/routes';
import { accountPages, routeAt } from './routes';

export function analyticsAllowedForPath(path: string, cookieGranted: boolean) {
  const route = routeAt(path);
  return Boolean(
    cookieGranted &&
      route &&
      !accountPages.includes(route.page) &&
      !isPrivateLessonPage(route.page) &&
      !qualificationSlidePages.includes(route.page) &&
      !serviceLessonSlidePages.includes(route.page),
  );
}
