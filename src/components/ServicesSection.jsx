import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import SectionBar from './SectionBar.jsx';
import { SERVICES } from '../data/clinicData.js';
import './ServicesSection.css';

export default function ServicesSection({ onNavigate }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const total = SERVICES.length;
  const activeService = SERVICES[activeIdx];

  const prev = () => setActiveIdx((i) => (i - 1 + total) % total);
  const next = () => setActiveIdx((i) => (i + 1) % total);

  const handleLink = (e, href) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  // Compute circular shortest offset (-2, -1, 0, +1, +2)
  const getOffset = (idx) => {
    let diff = idx - activeIdx;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section className="section services-section" id="services">
      <div className="container">
        <SectionBar label="Services" number="03" />

        <div className="services-header-grid">
          <h2 className="editorial-heading">
            <span className="line-sans">Care for every</span>
            <span className="line-serif">kind of movement.</span>
          </h2>
          <p className="services-intro">
            From childhood posture to sports injuries and sudden back spasms,
            the same calm team looks after you.
          </p>
        </div>
      </div>

      {/* Orbital Arc Carousel */}
      <div className="services-orbital-stage">
        <svg
          className="services-arc-svg"
          viewBox="0 0 1200 220"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M 40 200 Q 600 -30 1160 200"
            fill="none"
            stroke="rgba(17, 19, 23, 0.09)"
            strokeWidth="1"
          />
        </svg>

        <div className="services-cards-track">
          {SERVICES.map((service, idx) => {
            const offset = getOffset(idx);
            const abs = Math.abs(offset);
            const isVisible = abs <= 2;

            const x = offset * 255;
            const y = abs * abs * 22;
            const rotate = offset * 7;
            const scale = offset === 0 ? 1 : abs === 1 ? 0.88 : 0.76;
            const opacity = offset === 0 ? 1 : abs === 1 ? 0.86 : 0.48;
            const zIndex = 10 - abs;

            return (
              <motion.button
                key={service.id}
                type="button"
                className={`service-orbital-card ${
                  offset === 0 ? 'is-center' : ''
                }`}
                style={{ zIndex }}
                animate={{
                  x,
                  y,
                  rotate,
                  scale,
                  opacity: isVisible ? opacity : 0,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 220,
                  damping: 26,
                }}
                onClick={() => {
                  if (offset === 0) {
                    if (onNavigate) onNavigate(`/services/${service.slug}`);
                  } else {
                    setActiveIdx(idx);
                  }
                }}
                aria-label={`${service.id} ${service.title}`}
              >
                <span className="service-node-badge tnum">{service.id}</span>
                <img
                  src={service.image}
                  alt={service.title}
                  className="service-orbital-img"
                  loading="lazy"
                />
              </motion.button>
            );
          })}
        </div>
      </div>

      <div className="container">
        <div className="services-active-panel">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeService.id}
              className="services-active-copy"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <h3 className="services-active-title">
                <span className="services-active-num tnum">
                  {activeService.id}
                </span>
                <span>{activeService.title}</span>
              </h3>
              <p className="services-active-desc">{activeService.description}</p>
            </motion.div>
          </AnimatePresence>

          <div className="services-controls-row">
            <div className="services-mobile-arrows">
              <button
                type="button"
                className="services-arrow-btn"
                onClick={prev}
                aria-label="Previous service"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                className="services-arrow-btn"
                onClick={next}
                aria-label="Next service"
              >
                <ArrowRight size={16} />
              </button>
            </div>

            <div className="services-selector-pills" role="tablist">
              {SERVICES.map((service, idx) => (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIdx}
                  className={`services-num-btn tnum ${
                    idx === activeIdx ? 'is-active' : ''
                  }`}
                  onClick={() => {
                  if (offset === 0) {
                    if (onNavigate) onNavigate(`/services/${service.slug}`);
                  } else {
                    setActiveIdx(idx);
                  }
                }}
                >
                  {service.id}
                </button>
              ))}
            </div>

            <a
              href={`/services/${activeService.slug}`}
              className="btn-pill-outline"
              onClick={(e) => handleLink(e, `/services/${activeService.slug}`)}
            >
              <span>View {activeService.title.toLowerCase()}</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
