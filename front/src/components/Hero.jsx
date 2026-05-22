import { useTranslation } from 'react-i18next';

function Hero() {
  const { t } = useTranslation();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content reveal">
            <span className="eyebrow hero-eyebrow">
              <span className="dot" />
              {t('hero.eyebrow')}
            </span>

            <h1 className="hero-title">
              {t('hero.titlePre')}{' '}
              <span className="text-gradient">{t('hero.titleHighlight')}</span>
            </h1>

            <p className="hero-subtitle">{t('hero.subtitle')}</p>

            <div className="hero-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => scrollTo('download')}
              >
                {t('hero.cta1')}
                <svg
                  className="arrow"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => scrollTo('how-it-works')}
              >
                {t('hero.cta2')}
              </button>
            </div>

            <div className="hero-meta">
              <div className="hero-avatars" aria-hidden="true">
                <span>M</span>
                <span>A</span>
                <span>S</span>
                <span>+</span>
              </div>
              <span>{t('hero.metaTrusted')}</span>
              <span className="hero-meta-divider" />
              <span className="hero-rating">
                <span className="hero-stars">★★★★★</span>
                4.9 · {t('hero.metaReviews')}
              </span>
            </div>
          </div>

          <div className="hero-visual reveal" data-delay="2">
            <div className="hero-stage">
              <div className="hero-grid-bg" aria-hidden="true" />

              <div className="devices" aria-hidden="true">
                <div className="device device-1">
                  <div className="device-screen">
                    <div className="device-notch" />
                    <div className="app-ui">
                      <div className="app-topbar">
                        <h4>{t('hero.appGreeting')}</h4>
                        <span className="app-avatar" />
                      </div>
                      <div className="greeting-card">
                        <div className="greet-label">{t('hero.appLabel')}</div>
                        <div className="greet-text">{t('hero.appPrompt')}</div>
                      </div>
                      <div className="activity-tiles">
                        <div className="activity-tile is-primary">
                          <span className="tile-emoji">📚</span>
                          <span className="tile-label">{t('hero.tileLearn')}</span>
                        </div>
                        <div className="activity-tile">
                          <span className="tile-emoji">🎮</span>
                          <span className="tile-label">{t('hero.tilePlay')}</span>
                        </div>
                        <div className="activity-tile">
                          <span className="tile-emoji">📊</span>
                          <span className="tile-label">{t('hero.tileProgress')}</span>
                        </div>
                        <div className="activity-tile">
                          <span className="tile-emoji">⭐</span>
                          <span className="tile-label">{t('hero.tileRewards')}</span>
                        </div>
                      </div>
                      <div className="streak-row">
                        <div>
                          <div className="streak-label">{t('hero.streakLabel')}</div>
                          <div className="streak-value">12 {t('hero.daysShort')}</div>
                        </div>
                        <div className="mini-chart" style={{ width: 80, height: 28 }}>
                          <span style={{ height: '40%' }} />
                          <span style={{ height: '65%' }} />
                          <span style={{ height: '50%' }} />
                          <span style={{ height: '85%' }} />
                          <span style={{ height: '70%' }} />
                          <span style={{ height: '100%' }} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="device device-2">
                  <div className="device-screen">
                    <div className="device-notch" />
                    <div className="app-ui">
                      <div className="app-topbar">
                        <h4>{t('hero.progressTitle')}</h4>
                        <span className="app-avatar" />
                      </div>
                      <div className="progress-card">
                        <div className="label">{t('hero.weeklyLabel')}</div>
                        <div className="value">85%</div>
                      </div>
                      <div className="progress-bars">
                        <div className="progress-bar-row">
                          <div className="bar-label">
                            <span>{t('hero.barCommunication')}</span>
                            <span>90%</span>
                          </div>
                          <div className="progress-bar-track">
                            <div className="progress-bar-fill" style={{ width: '90%' }} />
                          </div>
                        </div>
                        <div className="progress-bar-row">
                          <div className="bar-label">
                            <span>{t('hero.barEmotion')}</span>
                            <span>72%</span>
                          </div>
                          <div className="progress-bar-track">
                            <div className="progress-bar-fill" style={{ width: '72%' }} />
                          </div>
                        </div>
                        <div className="progress-bar-row">
                          <div className="bar-label">
                            <span>{t('hero.barRoutines')}</span>
                            <span>64%</span>
                          </div>
                          <div className="progress-bar-track">
                            <div className="progress-bar-fill" style={{ width: '64%' }} />
                          </div>
                        </div>
                      </div>
                      <div className="mini-chart">
                        <span style={{ height: '35%' }} />
                        <span style={{ height: '55%' }} />
                        <span style={{ height: '42%' }} />
                        <span style={{ height: '78%' }} />
                        <span style={{ height: '62%' }} />
                        <span style={{ height: '90%' }} />
                        <span style={{ height: '100%' }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="trust reveal" data-delay="3">
          <div className="trust-content">
            <span>{t('hero.trustLine')}</span>
            <div className="trust-logos" aria-hidden="true">
              <span>EduMind</span>
              <span>CareKids</span>
              <span>NeuroPlay</span>
              <span>BrightPath</span>
              <span>FamilyOS</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
