import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Star } from 'lucide-react';
import SectionBar from './SectionBar.jsx';
import { PATIENT_STORIES } from '../data/clinicData.js';
import './StoriesSection.css';

export default function StoriesSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = PATIENT_STORIES[activeIdx];

  return (
    <section className="section stories-section" id="reviews">
      <div className="container">
        <SectionBar label="Patient stories" number="08" />

        <div className="stories-header-row">
          <h2 className="editorial-heading">
            <span className="line-sans">Loved by</span>
            <span className="line-serif">1,200+ patients.</span>
          </h2>

          <div className="stories-google-badge">
            <span className="stories-stars">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  fill="var(--star-gold)"
                  color="var(--star-gold)"
                />
              ))}
            </span>
            <span className="tnum">
              <strong>4.9</strong> from 1,200+ Google reviews
            </span>
          </div>
        </div>

        <div className="stories-grid">
          {/* Left Portrait */}
          <div className="stories-portrait-card">
            <AnimatePresence mode="wait">
              <motion.img
                key={active.id}
                src={active.image}
                alt={active.name}
                className="stories-portrait-img"
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              />
            </AnimatePresence>
            <span className="stories-treatment-pill">{active.treatment}</span>
          </div>

          {/* Right Quote + Switcher */}
          <div className="stories-content-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                className="stories-quote-wrap"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <span className="stories-quote-mark" aria-hidden="true">
                  “
                </span>
                <blockquote className="stories-quote">{active.quote}</blockquote>
                <div className="stories-author">
                  <strong>{active.name}</strong>
                  <span>{active.since}</span>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="stories-switcher-wrap">
              <div className="stories-selector-row" role="tablist">
                {PATIENT_STORIES.map((story, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={story.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Show ${story.name}'s story`}
                      className={`stories-avatar-btn ${
                        isActive ? 'is-active' : ''
                      }`}
                      onClick={() => setActiveIdx(idx)}
                    >
                      <img src={story.image} alt={story.name} />
                      <span>{story.name}</span>
                    </button>
                  );
                })}
              </div>

              <a href="#reviews" className="stories-read-all">
                <span>Read all reviews</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
