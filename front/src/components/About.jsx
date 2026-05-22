import { useTranslation } from 'react-i18next';

function About() {
  const { t } = useTranslation();

  const cards = [
    {
      key: 'feature1',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </svg>
      ),
    },
    {
      key: 'feature2',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 3v18h18" />
          <path d="M7 14l4-4 3 3 5-6" />
        </svg>
      ),
    },
    {
      key: 'feature3',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    },
  ];

  return (
    <section id="about" className="about section">
      <div className="container">
        <div className="about-grid">
          <div className="about-text reveal">
            <span className="eyebrow">
              <span className="dot" />
              {t('about.eyebrow')}
            </span>
            <h2 className="section-title" style={{ marginTop: '1rem' }}>
              {t('about.title')}
            </h2>
            <p>{t('about.whatIsText')}</p>
            <p>{t('about.visionText')}</p>

            <div className="about-stats">
              <div className="about-stat">
                <div className="num">12k+</div>
                <div className="label">{t('about.statFamilies')}</div>
              </div>
              <div className="about-stat">
                <div className="num">98%</div>
                <div className="label">{t('about.statSatisfaction')}</div>
              </div>
              <div className="about-stat">
                <div className="num">24/7</div>
                <div className="label">{t('about.statSupport')}</div>
              </div>
            </div>
          </div>

          <div className="about-cards">
            {cards.map((card, i) => (
              <div
                key={card.key}
                className="about-card reveal"
                data-delay={i + 1}
              >
                <div className="icon-wrap">{card.icon}</div>
                <div>
                  <h4>{t(`about.${card.key}Title`)}</h4>
                  <p>{t(`about.${card.key}Text`)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
