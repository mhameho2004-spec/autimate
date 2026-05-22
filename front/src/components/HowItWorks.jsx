import { useTranslation } from 'react-i18next';

const STEPS = [
  {
    key: 'step1',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    key: 'step2',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    key: 'step3',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    ),
  },
];

function HowItWorks() {
  const { t } = useTranslation();

  return (
    <section id="how-it-works" className="how section">
      <div className="container">
        <div className="section-heading reveal">
          <span className="eyebrow">
            <span className="dot" />
            {t('how.eyebrow')}
          </span>
          <h2 className="section-title">{t('how.title')}</h2>
          <p className="section-subtitle">{t('how.subtitle')}</p>
        </div>

        <div className="how-track">
          {STEPS.map((s, i) => (
            <div key={s.key} className="how-card reveal" data-delay={i + 1}>
              <div className="how-step">{String(i + 1).padStart(2, '0')}</div>
              <h3>{t(`how.${s.key}Title`)}</h3>
              <p>{t(`how.${s.key}Text`)}</p>
              {i < STEPS.length - 1 && (
                <span className="how-arrow">
                  {t(`how.${s.key}Cta`)}
                  <svg
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
