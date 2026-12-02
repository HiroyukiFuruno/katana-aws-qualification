import { useAccount } from '../../auth/AuthContext';
import { usePreferences } from '../../preferences';
import { appliedSlideCopy } from '../slideContent';
import { appliedServiceLessonRecordKey } from './record';
import { ServiceLessonSession } from './ServiceLessonSession';
import type { ServiceLessonSlideProps } from './types';

export function ServiceLessonSlides(props: ServiceLessonSlideProps) {
  const { state } = useAccount();
  const { t } = usePreferences();
  if (state.status === 'error' || state.status === 'loading') {
    return (
      <main id="main" className="shell progress-status layout-stack">
        <p role={state.status === 'error' ? 'alert' : 'status'}>
          {t(state.status === 'error' ? 'progressAuthFailed' : 'progressAuthLoading')}
        </p>
        <a href={props.articleHref}>{appliedSlideCopy(props.locale).article}</a>
      </main>
    );
  }
  const accountId = state.account?.id;
  const storageKey = appliedServiceLessonRecordKey(
    props.lesson.id,
    accountId ? { kind: 'member', userId: accountId } : { kind: 'guest' },
  );
  return (
    <ServiceLessonSession {...props} key={storageKey} accountId={accountId} storageKey={storageKey} />
  );
}
