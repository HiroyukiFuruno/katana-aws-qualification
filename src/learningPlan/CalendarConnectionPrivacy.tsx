import { usePreferences } from '../preferences';
import type { CalendarDestination } from './connectedCalendarResponse';

const guidance = {
  google: [
    {
      label: 'learningPlanCalendarGoogle',
      href: 'https://support.google.com/accounts/answer/13533235?hl=ja',
    },
  ],
  outlook: [
    {
      label: 'learningPlanCalendarOutlookPersonal',
      href: 'https://account.live.com/consent/Manage',
    },
    {
      label: 'learningPlanCalendarOutlookOrganization',
      href: 'https://support.microsoft.com/ja-jp/accounts-billing/work-school/edit-or-revoke-application-permissions-in-the-my-apps-portal',
    },
  ],
} as const;

export function CalendarConnectionPrivacy({
  provider,
  onForget,
}: {
  provider: CalendarDestination;
  onForget(): void;
}) {
  const { t } = usePreferences();
  return (
    <details className="layout-stack">
      <summary>{t('learningPlanCalendarForget')}</summary>
      <p>{t('learningPlanCalendarForgetHelp')}</p>
      <button type="button" onClick={onForget}>
        {t('learningPlanCalendarForgetConfirm')}
      </button>
      <p>{t('learningPlanCalendarRevokeHelp')}</p>
      <ul>
        {guidance[provider].map(({ label, href }) => (
          <li key={href}>
            <a href={href}>{t(label)}</a>
          </li>
        ))}
      </ul>
    </details>
  );
}
