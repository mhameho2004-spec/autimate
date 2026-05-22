import { useTranslation } from 'react-i18next';

const QUOTES = ['t1', 't2', 't3'];

function Testimonials() {
  const { t } = useTranslation();

  return (
    <section id="testimonials" className="testimonials section">
      <div className="container">
        <div className="section-heading reveal">
          <span className="eyebrow">
            <span className="dot" />
            {t('testimonials.eyebrow')}
          </span>
          <h2 className="section-title">{t('testimonials.title')}</h2>
          <p className="section-subtitle">{t('testimonials.subtitle')}</p>
        </div>

        <div className="testimonials-grid">
          {QUOTES.map((id, i) => {
            const name = t(`testimonials.${id}.name`);
            return (
              <article
                key={id}
                className="testimonial reveal"
                data-delay={i + 1}
              >
                <div className="quote-mark" aria-hidden="true">
                  “
                </div>
                <div className="stars" aria-label="5 stars">
                  ★★★★★
                </div>
                <p>{t(`testimonials.${id}.quote`)}</p>
                <div className="author">
                  <div className="author-avatar" aria-hidden="true">
                    {name.trim().charAt(0)}
                  </div>
                  <div className="author-info">
                    <span className="author-name">{name}</span>
                    <span className="author-role">{t(`testimonials.${id}.role`)}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
