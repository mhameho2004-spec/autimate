import { useTranslation } from 'react-i18next';

function AppShowcase() {
  const { t } = useTranslation();

  return (
    <section id="download" className="showcase section">
      <div className="container">
        <div className="showcase-card reveal">
          <div className="showcase-grid">
            <div className="showcase-text">
              <span className="eyebrow">
                <span className="dot" />
                {t('showcase.eyebrow')}
              </span>
              <h2 className="section-title">{t('showcase.title')}</h2>
              <p>{t('showcase.description')}</p>

              <ul className="showcase-features">
                <li className="item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {t('showcase.feature1')}
                </li>
                <li className="item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {t('showcase.feature2')}
                </li>
                <li className="item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {t('showcase.feature3')}
                </li>
              </ul>

              <div className="store-buttons">
                <a href="#" className="store-btn">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                  </svg>
                  <span className="store-meta">
                    <span className="store-small">{t('showcase.downloadOn')}</span>
                    <span className="store-big">App Store</span>
                  </span>
                </a>
                <a href="#" className="store-btn is-dark">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                  </svg>
                  <span className="store-meta">
                    <span className="store-small">{t('showcase.getItOn')}</span>
                    <span className="store-big">Google Play</span>
                  </span>
                </a>
              </div>
            </div>

            <div className="showcase-visual" aria-hidden="true">
              <div className="showcase-phone">
                <div className="device-screen" style={{ borderRadius: 28 }}>
                  <div className="device-notch" />
                  <div className="app-ui">
                    <div className="app-topbar">
                      <h4>Autimate</h4>
                      <span className="app-avatar" />
                    </div>

                    <div className="greeting-card">
                      <div className="greet-label">{t('showcase.appLabel')}</div>
                      <div className="greet-text">{t('showcase.appPrompt')}</div>
                    </div>

                    <div className="activity-tiles">
                      <div className="activity-tile is-primary">
                        <span className="tile-emoji">📚</span>
                        <span className="tile-label">{t('hero.tileLearn')}</span>
                      </div>
                      <div className="activity-tile">
                        <span className="tile-emoji">🎯</span>
                        <span className="tile-label">{t('showcase.tileFocus')}</span>
                      </div>
                      <div className="activity-tile">
                        <span className="tile-emoji">💬</span>
                        <span className="tile-label">{t('showcase.tileTalk')}</span>
                      </div>
                      <div className="activity-tile">
                        <span className="tile-emoji">⭐</span>
                        <span className="tile-label">{t('hero.tileRewards')}</span>
                      </div>
                    </div>

                    <div className="streak-row">
                      <div>
                        <div className="streak-label">{t('showcase.streakLabel')}</div>
                        <div className="streak-value">7 {t('hero.daysShort')}</div>
                      </div>
                      <div className="mini-chart" style={{ width: 80, height: 28 }}>
                        <span style={{ height: '50%' }} />
                        <span style={{ height: '75%' }} />
                        <span style={{ height: '60%' }} />
                        <span style={{ height: '95%' }} />
                        <span style={{ height: '80%' }} />
                        <span style={{ height: '100%' }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="float-chip is-tl">
                <span className="dot" />
                {t('showcase.chipOnline')}
              </div>
              <div className="float-chip is-br">
                ⭐ 4.9 · {t('showcase.chipRated')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AppShowcase;
