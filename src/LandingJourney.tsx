import { assessmentDate, assessmentEstimate, assessmentItems } from './assessment';
import { CertificationOverviewLink } from './CertificationOverviewContent';
import { LandingCatalogStats } from './LandingCatalogStats';
import { LandingSectionTitle } from './LandingStory';
import { localePath } from './locales';
import { usePreferences } from './preferences';
import { StudyEntryCards } from './StudyEntryCards';

const values = [
  ['landingQuickTitle', 'commuteStudyAnswer'],
  ['landingWhyTitle', 'answerExplanationsAnswer'],
  ['landingGuestTitle', 'guestStudyAnswer'],
] as const;

export function LandingValues() {
  const { t } = usePreferences();
  return (
    <section className="landing-values" aria-labelledby="landing-values-title">
      <div className="landing-section-heading">
        <span className="landing-kicker" aria-hidden="true">
          {t('landingValueLabel')}
        </span>
        <h2 id="landing-values-title">
          <LandingSectionTitle text={t('landingValuesTitle')} />
        </h2>
      </div>
      <div className="landing-value-grid">
        {values.map(([title, description], index) => (
          <article key={title}>
            <span className="landing-value-number" aria-hidden="true">
              0{index + 1}
            </span>
            <h3>{t(title)}</h3>
            <p>{t(description)}</p>
          </article>
        ))}
      </div>
      <LandingCatalogStats />
    </section>
  );
}

export function LandingPaths() {
  const { locale, t } = usePreferences();
  const estimate = assessmentEstimate(assessmentItems([], assessmentDate()).length);
  return (
    <section className="landing-paths" aria-labelledby="landing-paths-title">
      <div className="landing-section-heading">
        <span className="landing-kicker" aria-hidden="true">
          {t('landingNextStepLabel')}
        </span>
        <h2 id="landing-paths-title">
          <LandingSectionTitle text={t('landingStartTitle')} />
        </h2>
      </div>
      <StudyEntryCards locale={locale} headingLevel={3} />
      <ul className="landing-support-links">
        <li>
          <a href={localePath(locale, 'study')}>{t('study')}</a>
        </li>
        <li>
          <CertificationOverviewLink locale={locale}>{t('certOverviewTitle')}</CertificationOverviewLink>
        </li>
        <li>
          <a href={localePath(locale, 'assessment')}>{t('skillsAssessment')}</a>
          {estimate.count > 0 && <small>{t('assessmentLength', estimate)}</small>}
        </li>
      </ul>
    </section>
  );
}
