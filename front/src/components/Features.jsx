import { useRef } from 'react';
import { useTranslation } from 'react-i18next';

function Features() {
  const { t } = useTranslation();
  const gridRef = useRef(null);

  // Magnetic spotlight effect — tracks pointer to draw subtle gradient
  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--mx', `${x}%`);
    card.style.setProperty('--my', `${y}%`);
  };

  const features = [
    {
      key: 'card1',
      wide: true,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 11a3 3 0 1 0 6 0V5a3 3 0 0 0-6 0z" />
          <path d="M17.5 11a5.5 5.5 0 0 1-11 0M12 16.5V21M8 21h8" />
        </svg>
      ),
    },
    {
      key: 'card2',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      ),
    },
    {
      key: 'card3',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
          <path d="M9 16l2 2 4-4" />
        </svg>
      ),
    },
    {
      key: 'card4',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 3h18v18H3z" opacity="0" />
          <path d="M21 12c-2 0-4 2-4 4s2 4 4 4v-8zM3 12c2 0 4-2 4-4s-2-4-4-4v8z" />
          <circle cx="12" cy="12" r="3" />
          <path d="M12 5v3M12 16v3M5 12h3M16 12h3" />
        </svg>
      ),
    },
  ];

  return (
    <section id="features" className="features section">
      <div className="container">
        <div className="section-heading reveal">
          <span className="eyebrow">
            <span className="dot" />
            {t('features.eyebrow')}
          </span>
          <h2 className="section-title">{t('features.title')}</h2>
          <p className="section-subtitle">{t('features.subtitle')}</p>
        </div>

        <div ref={gridRef} className="features-grid">
          {features.map((f, i) => (
            <article
              key={f.key}
              className={`feature-card reveal ${f.wide ? 'is-wide' : ''}`}
              data-delay={i + 1}
              onMouseMove={handleMouseMove}
            >
              {f.wide ? (
                <>
                  <div>
                    <div className="feature-icon">{f.icon}</div>
                    <h3>{t(`features.${f.key}Title`)}</h3>
                    <p>{t(`features.${f.key}Text`)}</p>
                  </div>
                  <div className="feature-visual" aria-hidden="true">
                    <div className="feature-visual-inner">
                      <div className="fv-row">
                        <span className="dot" />
                        <span className="fv-label">{t('features.cue1')}</span>
                        <span className="fv-meta">+12%</span>
                      </div>
                      <div className="fv-row is-accent">
                        <span className="dot" />
                        <span className="fv-label">{t('features.cue2')}</span>
                        <span className="fv-meta">+8%</span>
                      </div>
                      <div className="fv-row is-success">
                        <span className="dot" />
                        <span className="fv-label">{t('features.cue3')}</span>
                        <span className="fv-meta">+24%</span>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="feature-icon">{f.icon}</div>
                  <h3>{t(`features.${f.key}Title`)}</h3>
                  <p>{t(`features.${f.key}Text`)}</p>
                </>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
