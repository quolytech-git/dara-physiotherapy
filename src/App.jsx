import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import AboutSection from './components/AboutSection.jsx';
import TreatmentsSection from './components/TreatmentsSection.jsx';
import ServicesSection from './components/ServicesSection.jsx';
import TechnologySection from './components/TechnologySection.jsx';
import TeamSection from './components/TeamSection.jsx';
import FirstVisitSection from './components/FirstVisitSection.jsx';
import ResultsSection from './components/ResultsSection.jsx';
import StoriesSection from './components/StoriesSection.jsx';
import PricingSection from './components/PricingSection.jsx';
import FaqSection from './components/FaqSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import LocationSection from './components/LocationSection.jsx';
import FinalCtaFooter from './components/FinalCtaFooter.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <TreatmentsSection />
        <ServicesSection />
        <TechnologySection />
        <TeamSection />
        <FirstVisitSection />
        <ResultsSection />
        <StoriesSection />
        <PricingSection />
        <FaqSection />
        <ContactSection />
        <LocationSection />
      </main>
      <FinalCtaFooter />
    </>
  );
}
