import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import './App.css';
import './i18n';

import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import AppShowcase from './components/AppShowcase';
import Testimonials from './components/Testimonials';
import Team from './components/Team';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';

import useReveal from './hooks/useReveal';

const SECTION_IDS = [
  'home',
  'about',
  'features',
  'how-it-works',
  'download',
  'testimonials',
  'team',
  'faq',
  'contact',
];

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [darkMode, setDarkMode] = useState(true);
  const { i18n } = useTranslation();

  useReveal();

  useEffect(() => {
    // Dark mode preference (defaults to dark for this brand)
    const stored = localStorage.getItem('darkMode');
    const initial = stored === null ? true : stored === 'true';
    setDarkMode(initial);
    document.body.classList.toggle('dark-mode', initial);

    // Initial language direction
    document.documentElement.setAttribute(
      'dir',
      i18n.language === 'ar' ? 'rtl' : 'ltr',
    );
    document.documentElement.setAttribute('lang', i18n.language);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    document.documentElement.setAttribute(
      'dir',
      i18n.language === 'ar' ? 'rtl' : 'ltr',
    );
    document.documentElement.setAttribute('lang', i18n.language);
  }, [i18n.language]);

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY + 120; // offset for floating header
      let current = SECTION_IDS[0];
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleDarkMode = () => {
    const next = !darkMode;
    setDarkMode(next);
    localStorage.setItem('darkMode', String(next));
    document.body.classList.toggle('dark-mode', next);
  };

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="landing-page">
      <Header
        activeSection={activeSection}
        scrollToSection={scrollToSection}
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />

      <main>
        <Hero />
        <About />
        <Features />
        <HowItWorks />
        <AppShowcase />
        <Testimonials />
        <Team />
        <FAQ />
        <Contact />
      </main>

      <Footer scrollToSection={scrollToSection} />

      <ChatBot />
    </div>
  );
}

export default App;
