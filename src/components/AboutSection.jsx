import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SectionBar from './SectionBar.jsx';
import { ABOUT_STATEMENT, ABOUT_STATS } from '../data/clinicData.js';
import './AboutSection.css';

function RevealWord({ word, progress, range }) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span style={{ opacity }} className="about-word">
      {word}{' '}
    </motion.span>
  );
}

export default function AboutSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.82', 'end 0.52'],
  });

  const words = ABOUT_STATEMENT.split(' ');

  return (
    <section className="section about-section" id="about" ref={containerRef}>
      <div className="container">
        <SectionBar label="About Dara Physio" number="01" />

        <div className="about-statement-wrap">
          <p className="about-statement">
            {words.map((word, index) => {
              const start = index / words.length;
              const end = (index + 1) / words.length;
              return (
                <RevealWord
                  key={`${word}-${index}`}
                  word={word}
                  progress={scrollYProgress}
                  range={[start, end]}
                />
              );
            })}
          </p>
        </div>

        <div className="about-stats-grid">
          {ABOUT_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              className="about-stat-item"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <div className="about-stat-value tnum">{stat.value}</div>
              <div className="about-stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="about-cta-wrap">
          <a href="#team" className="about-team-cta">
            <span>Meet the team</span>
            <span className="circle-arrow circle-arrow--dark">
              <ArrowUpRight size={16} />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
