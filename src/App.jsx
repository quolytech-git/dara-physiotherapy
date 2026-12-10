import { useState, useEffect, useCallback, useRef } from 'react';
import Lenis from 'lenis';
import { AnimatePresence, motion } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import AboutSection from './components/AboutSection.jsx';
import TreatmentsSection from './components/TreatmentsSection.jsx';
import ServicesSection from './components/ServicesSection.jsx';
import TechnologySection from './components/TechnologySection.jsx';
import TeamSection from './components/TeamSection.jsx';
import FirstVisitSection from './components/FirstVisitSection.jsx';
import ResultsSection from './components/ResultsSection.jsx';
import PostureTransformationsSection from './components/PostureTransformationsSection.jsx';
import VideoSection from './components/VideoSection.jsx';
import StoriesSection from './components/StoriesSection.jsx';
import PricingSection from './components/PricingSection.jsx';
import FaqSection from './components/FaqSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import LocationSection from './components/LocationSection.jsx';
import FinalCtaFooter from './components/FinalCtaFooter.jsx';
import {
  ServicesPage,
  ServiceDetailPage,
  AboutPage,
  ContactPage,
  TreatmentDetailPage,
  TeamDetailPage,
  TransformationDetailPage,
  LegalPage,
} from './pages/SecondaryPages.jsx';

export default function App() {
  const [path, setPath] = useState(
    () => window.location.pathname + window.location.hash
  );
  const [introDone, setIntroDone] = useState(false);
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
      autoResize: true,
    });
    lenisRef.current = lenis;

    const ro = new ResizeObserver(() => {
      lenis.resize();
    });
    ro.observe(document.documentElement);
    ro.observe(document.body);

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
    setTimeout(() => {
      lenisRef.current?.resize();
    }, 80);
  }, []);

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
          if (lenisRef.current) {
            lenisRef.current.scrollTo(el, { offset: -20 });
          } else {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }, 140);
    } else if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: false });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const pathname = path.split('#')[0] || '/';

  const renderPage = () => {
    if (pathname === '/services') {
      return <ServicesPage onNavigate={navigate} />;
    }
    if (pathname.startsWith('/services/')) {
      const slug = pathname.replace('/services/', '');
      return <ServiceDetailPage slug={slug} onNavigate={navigate} />;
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
    if (pathname.startsWith('/team/')) {
      const slug = pathname.replace('/team/', '');
      return <TeamDetailPage slug={slug} onNavigate={navigate} />;
    }
    if (pathname.startsWith('/transformations/')) {
      const id = pathname.replace('/transformations/', '');
      return <TransformationDetailPage id={id} onNavigate={navigate} />;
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
        <Hero onNavigate={navigate} ready={introDone} />
        <AboutSection />
        <TreatmentsSection onNavigate={navigate} />
        <ServicesSection onNavigate={navigate} />
        <TechnologySection />
        <TeamSection onNavigate={navigate} />
        <FirstVisitSection onNavigate={navigate} />
        <ResultsSection />
        <PostureTransformationsSection onNavigate={navigate} />
        <VideoSection onNavigate={navigate} />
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
      <LoadingScreen onComplete={handleIntroComplete} />
      <Navbar onNavigate={navigate} />
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onAnimationComplete={() => lenisRef.current?.resize()}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      <FinalCtaFooter onNavigate={navigate} />
    </>
  );
}
