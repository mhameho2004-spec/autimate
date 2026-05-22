import { useState } from 'react';
import { useTranslation } from 'react-i18next';

const FAQS = ['q1', 'q2', 'q3', 'q4', 'q5'];

function FAQ() {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (i) => setOpenIndex(openIndex === i ? -1 : i);

  return (
    <section id="faq" className="faq section">
      <div className="container">
        <div className="faq-grid">
          <aside className="faq-aside reveal">
            <span className="eyebrow">
              <span className="dot" />
              {t('faq.eyebrow')}
            </span>
            <h2 className="section-title" style={{ marginTop: '1rem' }}>
              {t('faq.title')}
            </h2>
            <p>{t('faq.subtitle')}</p>

            <a href="#contact" className="btn btn-secondary">
              {t('faq.ctaContact')}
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
            </a>
          </aside>

          <div className="faq-list reveal" data-delay="2">
            {FAQS.map((id, i) => (
              <div
                key={id}
                className={`faq-item ${openIndex === i ? 'is-open' : ''}`}
              >
                <button
                  type="button"
                  className="faq-q"
                  onClick={() => toggle(i)}
                  aria-expanded={openIndex === i}
                  aria-controls={`faq-panel-${i}`}
                >
                  <span>{t(`faq.${id}.q`)}</span>
                  <span className="faq-icon" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </span>
                </button>
                <div
                  id={`faq-panel-${i}`}
                  className="faq-a"
                  role="region"
                  aria-hidden={openIndex !== i}
                >
                  <p>{t(`faq.${id}.a`)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FAQ;
