import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SMILE_TRANSFORMATIONS } from '../data/clinicData.js';
import './RealSmilesSection.css';

function SliderToothIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M7.5 3.5C5.2 3.5 3.5 5.4 3.5 8.1C3.5 11.4 5.1 13.7 5.8 16.9C6.2 18.8 6.8 20.5 8.1 20.5C9.3 20.5 9.8 18.7 10.4 16.8C10.8 15.5 11.3 14.8 12 14.8C12.7 14.8 13.2 15.5 13.6 16.8C14.2 18.7 14.7 20.5 15.9 20.5C17.2 20.5 17.8 18.8 18.2 16.9C18.9 13.7 20.5 11.4 20.5 8.1C20.5 5.4 18.8 3.5 16.5 3.5C14.8 3.5 13.6 4.4 12 4.4C10.4 4.4 9.2 3.5 7.5 3.5Z"
        fill="#ffffff"
      />
    </svg>
  );
}

function SmileCompareCard({ item, onNavigate }) {
  const [position, setPosition] = useState(50);

  const handleLink = (e) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(`/treatments/${item.slug}`);
    }
  };

  return (
    <article className="real-smile-card">
      <div className="real-smile-media">
        <img
          src={item.afterImage}
          alt={`${item.title} after`}
          className="real-smile-img"
          draggable={false}
          loading="lazy"
        />

        <div
          className="real-smile-before-clip"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={item.beforeImage}
            alt={`${item.title} before`}
            className="real-smile-img"
            draggable={false}
            loading="lazy"
          />
        </div>

        {/* Vertical divider line & tooth handle */}
        <div
          className="real-smile-divider"
          style={{ left: `${position}%` }}
          aria-hidden="true"
        >
          <div className="real-smile-handle">
            <SliderToothIcon />
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={`Compare before and after for ${item.title}`}
          className="real-smile-range"
        />
      </div>

      <a
        href={`/treatments/${item.slug}`}
        onClick={handleLink}
        className="real-smile-title-link"
      >
        <h4>{item.title}</h4>
        <ArrowUpRight size={18} className="real-smile-link-arrow" />
      </a>
    </article>
  );
}

export default function RealSmilesSection({ onNavigate }) {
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
    [0, 0.16, 0.55, 0.92],
    [1, 1, 0.55, 0.45]
  );
  const stickyScale = useTransform(
    scrollYProgress,
    [0, 0.16, 0.65],
    [1, 1, 0.96]
  );

  const leftCards = SMILE_TRANSFORMATIONS.filter((c) => c.column === 'left');
  const rightCards = SMILE_TRANSFORMATIONS.filter((c) => c.column === 'right');

  const handleCta = (e) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('/contact#appointment');
    }
  };

  return (
    <section
      className="real-smiles-section"
      id="transformations"
      ref={sectionRef}
    >
      {/* Sticky Center Heading Block (blurs behind scrolling cards) */}
      <div className="real-smiles-sticky-stage">
        <motion.div
          className="real-smiles-center-copy"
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

          <h2 className="real-smiles-heading">
            <span>Real </span>
            <em>Smiles</em>
          </h2>

          <p className="real-smiles-sub">
            No filters. No retouching. Just honest results from real patients
            who trusted us with their smile.
          </p>

          <a
            href="/contact#appointment"
            className="btn-primary-box"
            onClick={handleCta}
          >
            <span>Book a consultation</span>
            <span className="arrow-box">
              <ArrowUpRight size={18} />
            </span>
          </a>
        </motion.div>
      </div>

      {/* Staggered 2-Column Cards Scrolling Over Sticky Center */}
      <div className="container real-smiles-cards-container">
        <div className="real-smiles-grid">
          <div className="real-smiles-col real-smiles-col--left">
            {leftCards.map((item) => (
              <SmileCompareCard
                key={item.id}
                item={item}
                onNavigate={onNavigate}
              />
            ))}
          </div>

          <div className="real-smiles-col real-smiles-col--right">
            {rightCards.map((item) => (
              <SmileCompareCard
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
