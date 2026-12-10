import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SectionBar from './SectionBar.jsx';
import { TREATMENTS } from '../data/clinicData.js';
import './TreatmentsSection.css';

export default function TreatmentsSection({ onNavigate }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = TREATMENTS[activeIndex];

  // Dial rotation angle: 6 items distributed along top-right arc (-50deg to +50deg)
  const dialAngle = -50 + activeIndex * 20;

  const handleLink = (e, href) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <section className="section treatments-section" id="treatments">
      <div className="container">
        <SectionBar label="Popular treatments" number="02" />

        {/* Desktop Radial Dial + Interactive List */}
        <div className="treatments-desktop-grid">
          <div className="treatments-dial-col">
            <div className="treatments-dial-sticky">
              <div className="treatments-dial-ring">
                {/* Tick marks SVG */}
                <svg
                  className="treatments-dial-ticks"
                  viewBox="0 0 420 420"
                  aria-hidden="true"
                >
                  <circle
                    cx="210"
                    cy="210"
                    r="196"
                    fill="none"
                    stroke="rgba(17,19,23,0.08)"
                    strokeWidth="1"
                  />
                  {[...Array(36)].map((_, i) => {
                    const angle = (i * 10 * Math.PI) / 180;
                    const x1 = 210 + Math.cos(angle) * 188;
                    const y1 = 210 + Math.sin(angle) * 188;
                    const x2 = 210 + Math.cos(angle) * 196;
                    const y2 = 210 + Math.sin(angle) * 196;
                    return (
                      <line
                        key={i}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke="rgba(17,19,23,0.14)"
                        strokeWidth={i % 6 === 0 ? '1.5' : '1'}
                      />
                    );
                  })}
                </svg>

                {/* Rotating indicator dot on ring */}
                <motion.div
                  className="treatments-dial-pointer"
                  animate={{ rotate: dialAngle }}
                  transition={{ type: 'spring', stiffness: 180, damping: 24 }}
                >
                  <span className="treatments-dial-dot" />
                </motion.div>

                {/* Numbered markers 01-06 along the top */}
                <div className="treatments-dial-numbers">
                  {TREATMENTS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`treatments-dial-num tnum ${
                        idx === activeIndex ? 'is-active' : ''
                      }`}
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Select ${item.title}`}
                    >
                      {item.id}
                    </button>
                  ))}
                </div>

                {/* Center 3D Glossy Illustration */}
                <div className="treatments-dial-image-wrap">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={active.id}
                      src={active.image}
                      alt={active.title}
                      className="treatments-dial-image"
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>

          <div className="treatments-list-col">
            {TREATMENTS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.a
                  key={item.id}
                  href={`/treatments/${item.slug}`}
                  className={`treatment-row ${isActive ? 'is-active' : ''}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onViewportEnter={() => setActiveIndex(idx)}
                  viewport={{ amount: 0.6 }}
                  onClick={(e) => handleLink(e, `/treatments/${item.slug}`)}
                >
                  <div className="treatment-row-main">
                    <div className="treatment-row-header">
                      <span className="treatment-row-num tnum">{item.id}</span>
                      <h3 className="treatment-row-title">{item.title}</h3>
                    </div>
                    <p className="treatment-row-desc">{item.description}</p>
                    <div className="treatment-row-meta">
                      <span>{item.time}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.visits}</span>
                    </div>
                  </div>
                  <span className="circle-arrow circle-arrow--light treatment-row-arrow">
                    <ArrowUpRight size={16} />
                  </span>
                </motion.a>
              );
            })}
          </div>
        </div>

        {/* Mobile Interactive Radial Dial + Animated Cards */}
        <div className="treatments-mobile-stack">
          <div className="treatments-mobile-dial-wrap">
            <div className="treatments-dial-ring treatments-dial-ring--mobile">
              <svg
                className="treatments-dial-ticks"
                viewBox="0 0 420 420"
                aria-hidden="true"
              >
                <circle
                  cx="210"
                  cy="210"
                  r="196"
                  fill="none"
                  stroke="rgba(17,19,23,0.08)"
                  strokeWidth="1"
                />
                {[...Array(36)].map((_, i) => {
                  const angle = (i * 10 * Math.PI) / 180;
                  const x1 = 210 + Math.cos(angle) * 188;
                  const y1 = 210 + Math.sin(angle) * 188;
                  const x2 = 210 + Math.cos(angle) * 196;
                  const y2 = 210 + Math.sin(angle) * 196;
                  return (
                    <line
                      key={i}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="rgba(17,19,23,0.14)"
                      strokeWidth={i % 6 === 0 ? '1.5' : '1'}
                    />
                  );
                })}
              </svg>

              <motion.div
                className="treatments-dial-pointer"
                animate={{ rotate: dialAngle }}
                transition={{ type: 'spring', stiffness: 180, damping: 24 }}
              >
                <span className="treatments-dial-dot" />
              </motion.div>

              <div className="treatments-dial-numbers">
                {TREATMENTS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`treatments-dial-num tnum ${
                      idx === activeIndex ? 'is-active' : ''
                    }`}
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Select ${item.title}`}
                  >
                    {item.id}
                  </button>
                ))}
              </div>

              <div className="treatments-dial-image-wrap">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={active.id}
                    src={active.image}
                    alt={active.title}
                    className="treatments-dial-image"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  />
                </AnimatePresence>
              </div>
            </div>
          </div>

          {TREATMENTS.map((item, idx) => (
            <motion.a
              key={item.id}
              href={`/treatments/${item.slug}`}
              className={`treatment-mobile-card ${
                idx === activeIndex ? 'is-active' : ''
              }`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              onViewportEnter={() => setActiveIndex(idx)}
              onClick={(e) => handleLink(e, `/treatments/${item.slug}`)}
            >
              <div className="treatment-mobile-img-box">
                <img src={item.image} alt={item.title} loading="lazy" />
              </div>
              <div className="treatment-mobile-body">
                <div className="treatment-mobile-top">
                  <span className="treatment-row-num tnum">{item.id}</span>
                  <span className="circle-arrow circle-arrow--light">
                    <ArrowUpRight size={15} />
                  </span>
                </div>
                <h3 className="treatment-row-title">{item.title}</h3>
                <p className="treatment-row-desc">{item.description}</p>
                <div className="treatment-mobile-meta">
                  <div>
                    <span className="meta-label">Session time</span>
                    <span className="meta-val">{item.time}</span>
                  </div>
                  <div>
                    <span className="meta-label">Typical plan</span>
                    <span className="meta-val">{item.visits}</span>
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="treatments-footer-link">
          <a
            href="/services"
            className="btn-pill-outline"
            onClick={(e) => handleLink(e, '/services')}
          >
            <span>Explore all treatments</span>
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
