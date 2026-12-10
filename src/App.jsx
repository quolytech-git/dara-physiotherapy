import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import AboutSection from './components/AboutSection.jsx';
import TreatmentsSection from './components/TreatmentsSection.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <TreatmentsSection />
      </main>
    </>
  );
}
