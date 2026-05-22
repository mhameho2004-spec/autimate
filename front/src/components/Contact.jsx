import { useState } from 'react';
import { useTranslation } from 'react-i18next';

function Contact() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', phone: '', message: '' });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <div className="contact-card reveal">
          <div className="contact-info">
            <span className="eyebrow">
              <span className="dot" />
              {t('contact.eyebrow')}
            </span>
            <h2 className="section-title">{t('contact.title')}</h2>
            <p>{t('contact.subtitle')}</p>

            <div className="contact-channels">
              <a href="mailto:autimate@gmail.com" className="contact-channel">
                <span className="channel-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 8l7.89 5.26a2 2 0 0 0 2.22 0L21 8M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2z" />
                  </svg>
                </span>
                <span className="channel-meta">
                  <span className="channel-label">{t('contact.emailLabel')}</span>
                  <span className="channel-value">autimate@gmail.com</span>
                </span>
              </a>

              <a href="tel:+201228040614" className="contact-channel">
                <span className="channel-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <span className="channel-meta">
                  <span className="channel-label">{t('contact.phoneLabel')}</span>
                  <span className="channel-value">+20 122 804 0614</span>
                </span>
              </a>

              <div className="contact-channel" style={{ cursor: 'default' }}>
                <span className="channel-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <span className="channel-meta">
                  <span className="channel-label">{t('contact.addressLabel')}</span>
                  <span className="channel-value">{t('contact.addressText')}</span>
                </span>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="field-row">
              <div className="field">
                <label htmlFor="name">{t('contact.name')}</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={t('contact.namePlaceholder')}
                  autoComplete="name"
                />
              </div>

              <div className="field">
                <label htmlFor="email">{t('contact.emailField')}</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={t('contact.emailPlaceholder')}
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="phone">{t('contact.phoneField')}</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder={t('contact.phonePlaceholder')}
                autoComplete="tel"
              />
            </div>

            <div className="field">
              <label htmlFor="message">{t('contact.message')}</label>
              <textarea
                id="message"
                name="message"
                required
                value={formData.message}
                onChange={handleChange}
                placeholder={t('contact.messagePlaceholder')}
                rows={5}
              />
            </div>

            <button type="submit" className="btn btn-primary">
              {submitted ? t('contact.sent') : t('contact.submit')}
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

            <p className="form-fineprint">{t('contact.fineprint')}</p>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
