import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { POSTURE_TRANSFORMATIONS } from '../data/clinicData.js';
import './PostureTransformationsSection.css';

function SliderSpineIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <rect x="7" y="3" width="10" height="3.2" rx="1.6" fill="#ffffff" />
      <rect x="6" y="7.8" width="12" height="3.2" rx="1.6" fill="#ffffff" />
      <rect x="6.5" y="12.6" width="11" height="3.2" rx="1.6" fill="#ffffff" />
      <rect x="8" y="17.4" width="8" height="3.2" rx="1.6" fill="#ffffff" />
    </svg>
  );
}

function PostureCompareCard({ item, onNavigate }) {
  const [position, setPosition] = useState(50);

  const handleLink = (e) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(`/transformations/${item.id}`);
    }
  };

  return (
    <article className="posture-card">
      <div className="posture-media">
        <img
          src={item.afterImage}
          alt={`${item.title} after`}
          className="posture-img"
          draggable={false}
          loading="lazy"
        />

        <div
          className="posture-before-clip"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={item.beforeImage}
            alt={`${item.title} before`}
            className="posture-img"
            draggable={false}
            loading="lazy"
          />
        </div>

        <span className="posture-label posture-label--before">BEFORE</span>
        <span className="posture-label posture-label--after">AFTER</span>

        {/* Vertical divider line & spine handle */}
        <div
          className="posture-divider"
          style={{ left: `${position}%` }}
          aria-hidden="true"
        >
          <div className="posture-handle">
            <SliderSpineIcon />
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={`Compare before and after for ${item.title}`}
          className="posture-range"
        />
      </div>

      <a
        href={`/transformations/${item.id}`}
        onClick={handleLink}
        className="posture-title-link"
      >
        <h4>{item.title}</h4>
        <ArrowUpRight size={18} className="posture-link-arrow" />
      </a>
    </article>
  );
}

export default function PostureTransformationsSection({ onNavigate }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const blurFilter = useTransform(
    scrollYProgress,
    [0, 0.16, 0.55, 0.85],
    ['blur(0px)', 'blur(0px)', 'blur(14px)', 'blur(8px)']
  );
  const stickyOpacity = useTransform(
    scrollYProgress,
    [0, 0.16, 0.48, 0.85],
    [1, 1, 0.25, 0.18]
  );
  const stickyScale = useTransform(
    scrollYProgress,
    [0, 0.16, 0.65],
    [1, 1, 0.96]
  );

  const leftCards = POSTURE_TRANSFORMATIONS.filter((c) => c.column === 'left');
  const rightCards = POSTURE_TRANSFORMATIONS.filter((c) => c.column === 'right');

  const handleCta = (e) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('/contact#appointment');
    }
  };

  return (
    <section
      className="posture-transform-section"
      id="transformations"
      ref={sectionRef}
    >
      {/* Sticky Center Heading Block (blurs behind scrolling cards) */}
      <div className="posture-sticky-stage">
        <motion.div
          className="posture-center-copy"
          style={{
            filter: blurFilter,
            opacity: stickyOpacity,
            scale: stickyScale,
          }}
        >
          <span className="section-eyebrow">
            <span className="section-eyebrow-star" aria-hidden="true">
              *
            </span>
            <span>Transformations</span>
          </span>

          <h2 className="posture-heading">
            <span>Pain-Free </span>
            <em>Movement</em>
          </h2>

          <p className="posture-sub">
            No filters. No rushing. Just measurable posture and spinal
            alignment gains from patients across Tirana.
          </p>

          <a
            href="/contact#appointment"
            className="btn-primary-box"
            onClick={handleCta}
          >
            <span>Book an assessment</span>
            <span className="arrow-box">
              <ArrowUpRight size={18} />
            </span>
          </a>
        </motion.div>
      </div>

      {/* Staggered 2-Column Cards Scrolling Over Sticky Center */}
      <div className="container posture-cards-container">
        <div className="posture-grid">
          <div className="posture-col posture-col--left">
            {leftCards.map((item) => (
              <PostureCompareCard
                key={item.id}
                item={item}
                onNavigate={onNavigate}
              />
            ))}
          </div>

          <div className="posture-col posture-col--right">
            {rightCards.map((item) => (
              <PostureCompareCard
                key={item.id}
                item={item}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
