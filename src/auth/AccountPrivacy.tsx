import { usePreferences } from '../preferences';
import { DeleteAccount } from './DeleteAccount';
import { accountSettingsPath } from './navigation';

export function AccountPrivacy() {
  const { locale, t } = usePreferences();
  return (
    <section className="card">
      <h2>{t('accountPrivacyTitle')}</h2>
      <p>{t('accountPrivacyData')}</p>
      <p>{t('accountPrivacyLearning')}</p>
      <h3>{t('calendarPrivacyTitle')}</h3>
      <p>{t('calendarPrivacyUse')}</p>
      <p>{t('calendarPrivacyStorage')}</p>
      <p>{t('calendarPrivacyDeletion')}</p>
      <p>
        {t('calendarPrivacyGooglePolicy')}{' '}
        <a href="https://developers.google.com/terms/api-services-user-data-policy">
          {t('calendarPrivacyGooglePolicyLink')}
        </a>
      </p>
      <h3 id="account-deletion">{t('accountDeletionGuideTitle')}</h3>
      <p>{t('accountPrivacyDeletion')}</p>
      <a href={accountSettingsPath(locale)}>{t('accountSettings')}</a>
      <DeleteAccount />
    </section>
  );
}
