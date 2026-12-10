import { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import AboutSection from './components/AboutSection.jsx';
import TreatmentsSection from './components/TreatmentsSection.jsx';
import ServicesSection from './components/ServicesSection.jsx';
import TechnologySection from './components/TechnologySection.jsx';
import TeamSection from './components/TeamSection.jsx';
import FirstVisitSection from './components/FirstVisitSection.jsx';
import ResultsSection from './components/ResultsSection.jsx';
import RealSmilesSection from './components/RealSmilesSection.jsx';
import StoriesSection from './components/StoriesSection.jsx';
import PricingSection from './components/PricingSection.jsx';
import FaqSection from './components/FaqSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import LocationSection from './components/LocationSection.jsx';
import FinalCtaFooter from './components/FinalCtaFooter.jsx';
import {
  ServicesPage,
  AboutPage,
  ContactPage,
  TreatmentDetailPage,
  LegalPage,
} from './pages/SecondaryPages.jsx';

export default function App() {
  const [path, setPath] = useState(
    () => window.location.pathname + window.location.hash
  );

  useEffect(() => {
    const onPopState = () => {
      setPath(window.location.pathname + window.location.hash);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((href) => {
    window.history.pushState({}, '', href);
    setPath(href);

    const [, hash] = href.split('#');
    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const pathname = path.split('#')[0] || '/';

  const renderPage = () => {
    if (pathname === '/services') {
      return <ServicesPage onNavigate={navigate} />;
    }
    if (pathname === '/about') {
      return <AboutPage onNavigate={navigate} />;
    }
    if (pathname === '/contact') {
      return <ContactPage />;
    }
    if (pathname.startsWith('/treatments/')) {
      const slug = pathname.replace('/treatments/', '');
      return <TreatmentDetailPage slug={slug} onNavigate={navigate} />;
    }
    if (pathname === '/privacy') {
      return <LegalPage title="Privacy Policy" onNavigate={navigate} />;
    }
    if (pathname === '/terms') {
      return <LegalPage title="Terms of Care" onNavigate={navigate} />;
    }
    if (pathname === '/accessibility') {
      return (
        <LegalPage title="Accessibility Statement" onNavigate={navigate} />
      );
    }

    return (
      <>
        <Hero onNavigate={navigate} />
        <AboutSection />
        <TreatmentsSection onNavigate={navigate} />
        <ServicesSection onNavigate={navigate} />
        <TechnologySection />
        <TeamSection onNavigate={navigate} />
        <FirstVisitSection onNavigate={navigate} />
        <ResultsSection />
        <RealSmilesSection onNavigate={navigate} />
        <StoriesSection />
        <PricingSection onNavigate={navigate} />
        <FaqSection />
        <ContactSection />
        <LocationSection />
      </>
    );
  };

  return (
    <>
      <Navbar onNavigate={navigate} />
      <main>{renderPage()}</main>
      <FinalCtaFooter onNavigate={navigate} />
    </>
  );
}
