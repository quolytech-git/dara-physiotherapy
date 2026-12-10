import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import SectionBar from './SectionBar.jsx';
import { TECHNOLOGY_ITEMS } from '../data/clinicData.js';
import './TechnologySection.css';

const AUTO_DURATION = 6000;

export default function TechnologySection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const active = TECHNOLOGY_ITEMS[activeIdx];
  const total = TECHNOLOGY_ITEMS.length;

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setActiveIdx((i) => (i + 1) % total);
    }, AUTO_DURATION);
    return () => clearInterval(timer);
  }, [paused, total, activeIdx]);

  const prev = () => setActiveIdx((i) => (i - 1 + total) % total);
  const next = () => setActiveIdx((i) => (i + 1) % total);

  return (
    <section
      className="section tech-section"
      id="technology"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container">
        <SectionBar label="Technology" number="04" />

        <div className="tech-header-grid">
          <h2 className="editorial-heading">
            <span className="line-sans">Technology you</span>
            <span className="line-serif">can trust.</span>
          </h2>
          <p className="tech-intro">
            Precise, gentle and fast. The same equipment used by leading
            clinics, chosen to make every visit more comfortable.
          </p>
        </div>

        <div className="tech-stage">
          <div className="tech-visual-box">
            {TECHNOLOGY_ITEMS.map((item, idx) => (
              <motion.img
                key={item.id}
                src={item.image}
                alt={item.title}
                className="tech-visual-img"
                initial={false}
                animate={{
                  opacity: idx === activeIdx ? 1 : 0,
                  scale: idx === activeIdx ? 1 : 0.97,
                }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                style={{ pointerEvents: idx === activeIdx ? 'auto' : 'none' }}
              />
            ))}
          </div>

          <div className="tech-info-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                className="tech-info-body"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24 }}
              >
                <span className="tech-step-label tnum">
                  0{activeIdx + 1} / 0{total}
                </span>
                <h3 className="tech-item-title">{active.title}</h3>
                <p className="tech-item-desc">{active.description}</p>
                <div className="tech-specs-row">
                  {active.specs.map((spec) => (
                    <span key={spec} className="tech-spec-pill">
                      {spec}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="tech-mobile-arrows">
              <button
                type="button"
                className="services-arrow-btn"
                onClick={prev}
                aria-label="Previous technology"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                className="services-arrow-btn"
                onClick={next}
                aria-label="Next technology"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Tab Progress Bars */}
        <div className="tech-tabs-grid" role="tablist">
          {TECHNOLOGY_ITEMS.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`tech-tab-btn ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveIdx(idx)}
              >
                <div className="tech-tab-progress-track">
                  {isActive && (
                    <motion.div
                      key={`${item.id}-${paused ? 'paused' : 'run'}`}
                      className="tech-tab-progress-fill"
                      initial={{ width: '0%' }}
                      animate={{ width: paused ? '100%' : '100%' }}
                      transition={{
                        duration: paused ? 0.2 : AUTO_DURATION / 1000,
                        ease: 'linear',
                      }}
                    />
                  )}
                </div>
                <span className="tech-tab-label">{item.tabLabel}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
