import type { CoursePage } from './CourseNavigation';

export function coursePageFromSearch(search: string): CoursePage {
  const page = new URLSearchParams(search).get('mode');
  return page === 'review' || page === 'exam' || page === 'settings' ? page : 'study';
}

export function coursePageSearch(search: string, page: CoursePage) {
  const params = new URLSearchParams(search);
  if (page === 'study') params.delete('mode');
  else params.set('mode', page);
  const value = params.toString();
  return value ? `?${value}` : '';
}
