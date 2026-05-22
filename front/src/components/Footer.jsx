import { useTranslation } from 'react-i18next';

function Footer({ scrollToSection }) {
  const { t } = useTranslation();

  const navTo = (id) => (e) => {
    e.preventDefault();
    if (scrollToSection) scrollToSection(id);
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#home" className="brand" onClick={navTo('home')}>
              <span className="brand-logo">
                <img src="/logo.png" alt="" />
              </span>
              Autimate
            </a>
            <p>{t('footer.tagline')}</p>

            <div className="footer-socials">
              <a href="#" aria-label="X (Twitter)" className="footer-social">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2H21l-6.522 7.451L22 22h-6.812l-4.823-6.31L4.6 22H2l7.012-8.013L2 2h6.94l4.357 5.78L18.244 2zM17.06 20h1.882L7.06 4H5.06l12 16z" />
                </svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="footer-social">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a href="#" aria-label="Instagram" className="footer-social">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z" />
                </svg>
              </a>
              <a href="mailto:autimate@gmail.com" aria-label="Email" className="footer-social">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 8l7.89 5.26a2 2 0 0 0 2.22 0L21 8M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h5>{t('footer.product')}</h5>
            <ul>
              <li><a href="#features" onClick={navTo('features')}>{t('nav.features')}</a></li>
              <li><a href="#how-it-works" onClick={navTo('how-it-works')}>{t('nav.howItWorks')}</a></li>
              <li><a href="#download" onClick={navTo('download')}>{t('footer.download')}</a></li>
              <li><a href="#faq" onClick={navTo('faq')}>{t('nav.faq')}</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h5>{t('footer.company')}</h5>
            <ul>
              <li><a href="#about" onClick={navTo('about')}>{t('nav.about')}</a></li>
              <li><a href="#team" onClick={navTo('team')}>{t('nav.team')}</a></li>
              <li><a href="#testimonials" onClick={navTo('testimonials')}>{t('footer.testimonials')}</a></li>
              <li><a href="#contact" onClick={navTo('contact')}>{t('nav.contact')}</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h5>{t('footer.contactUs')}</h5>
            <ul>
              <li><a href="mailto:autimate@gmail.com">autimate@gmail.com</a></li>
              <li><a href="tel:+201228040614">+20 122 804 0614</a></li>
              <li>{t('contact.addressText')}</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {new Date().getFullYear()} Autimate. {t('footer.rights')}
          </span>
          <span className="made-with">
            {t('footer.madeWith')}
            <span className="heart">♥</span>
            {t('footer.forChildren')}
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
