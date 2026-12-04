import { useEffect, useRef, useState } from 'react';
import type { CoursePage } from './CourseNavigation';
import { coursePageFromSearch, coursePageSearch } from './coursePageQuery';

export function useCoursePageNavigation(onPop?: () => void) {
  const [page, setPage] = useState<CoursePage>(() => coursePageFromSearch(location.search));
  const onPopRef = useRef(onPop);
  onPopRef.current = onPop;
  useEffect(() => {
    const onPopState = () => {
      setPage(coursePageFromSearch(location.search));
      onPopRef.current?.();
    };
    addEventListener('popstate', onPopState);
    return () => removeEventListener('popstate', onPopState);
  }, []);
  function navigate(next: CoursePage, replace = false) {
    if (!replace && page === next && coursePageFromSearch(location.search) === next) return;
    setPage(next);
    const url = `${location.pathname}${coursePageSearch(location.search, next)}${location.hash}`;
    history[replace ? 'replaceState' : 'pushState'](history.state, '', url);
  }
  return { page, navigate };
}
