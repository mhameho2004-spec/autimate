import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

const NAV_ITEMS = [
  { id: 'home', key: 'nav.home' },
  { id: 'features', key: 'nav.features' },
  { id: 'how-it-works', key: 'nav.howItWorks' },
  { id: 'team', key: 'nav.team' },
  { id: 'faq', key: 'nav.faq' },
];

function Header({ activeSection, scrollToSection, darkMode, toggleDarkMode }) {
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const toggleLanguage = () => {
    const newLang = i18n.language === 'ar' ? 'en' : 'ar';
    i18n.changeLanguage(newLang);
    localStorage.setItem('language', newLang);
    document.documentElement.setAttribute('dir', newLang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', newLang);
  };

  const handleNav = (id) => {
    scrollToSection(id);
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className={`header ${isScrolled ? 'is-scrolled' : ''}`}>
        <div className="header-inner">
          <div className="header-bar">
            <a
              href="#home"
              className="brand"
              onClick={(e) => {
                e.preventDefault();
                handleNav('home');
              }}
              aria-label="Autimate"
            >
              <span className="brand-logo">
                <img src="/logo.png" alt="" />
              </span>
              Autimate
            </a>

            <nav className="nav-desktop" aria-label="Primary">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.id);
                  }}
                >
                  {t(item.key)}
                </a>
              ))}
            </nav>

            <div className="header-actions">
              <button
                className="icon-btn"
                onClick={toggleLanguage}
                aria-label="Toggle language"
                title={i18n.language === 'ar' ? 'English' : 'العربية'}
              >
                {i18n.language === 'ar' ? 'EN' : 'AR'}
              </button>
              <button
                className="icon-btn"
                onClick={toggleDarkMode}
                aria-label="Toggle dark mode"
                title={darkMode ? 'Light mode' : 'Dark mode'}
              >
                {darkMode ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                )}
              </button>

              <a
                href="#download"
                className="header-cta"
                onClick={(e) => {
                  e.preventDefault();
                  handleNav('download');
                }}
              >
                {t('nav.getApp')}
              </a>

              <button
                className="menu-toggle"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle menu"
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="3" y1="7" x2="21" y2="7" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="17" x2="21" y2="17" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div
        className={`mobile-sheet ${isMenuOpen ? 'is-open' : ''}`}
        onClick={() => setIsMenuOpen(false)}
      >
        <div className="mobile-sheet-inner" onClick={(e) => e.stopPropagation()}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? 'is-active' : ''}
              onClick={(e) => {
                e.preventDefault();
                handleNav(item.id);
              }}
            >
              {t(item.key)}
            </a>
          ))}
          <div className="mobile-divider" />
          <div className="mobile-actions">
            <a
              href="#download"
              className="btn btn-primary"
              onClick={(e) => {
                e.preventDefault();
                handleNav('download');
              }}
            >
              {t('nav.getApp')}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export default Header;
