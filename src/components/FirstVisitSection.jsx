import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Phone } from 'lucide-react';
import SectionBar from './SectionBar.jsx';
import { CLINIC_INFO, FIRST_VISIT_STEPS } from '../data/clinicData.js';
import './FirstVisitSection.css';

export default function FirstVisitSection({ onNavigate }) {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.75', 'end 0.65'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const handleLink = (e, href) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <section className="section first-visit-section" id="first-visit">
      <div className="container">
        <SectionBar label="Your first visit" number="06" />

        <div className="first-visit-grid">
          {/* Sticky Left Column */}
          <div className="first-visit-left">
            <div className="first-visit-sticky">
              <h2 className="editorial-heading">
                <span className="line-sans">Your first visit,</span>
                <span className="line-serif">start to finish.</span>
              </h2>

              <p className="first-visit-sub">
                About an hour with your physiotherapist. No referral needed, and
                no pressure to book anything else.
              </p>

              <div className="first-visit-mini-stats">
                <div className="mini-stat">
                  <strong>60 min</strong>
                  <span>in the chair</span>
                </div>
                <div className="mini-stat">
                  <strong>No referral</strong>
                  <span>needed</span>
                </div>
                <div className="mini-stat">
                  <strong>Same day</strong>
                  <span>written plan</span>
                </div>
              </div>

              <div className="first-visit-price-card">
                <div className="price-callout-row">
                  <span className="price-giant tnum">€35</span>
                  <span className="price-all-in">ALL IN</span>
                </div>

                <div className="price-actions">
                  <a
                    href="/contact#appointment"
                    className="btn-primary-box"
                    onClick={(e) => handleLink(e, '/contact#appointment')}
                  >
                    <span>Book the visit</span>
                    <span className="arrow-box">
                      <ArrowUpRight size={18} />
                    </span>
                  </a>
                  <a href={CLINIC_INFO.phoneHref} className="btn-pill-outline">
                    <Phone size={15} />
                    <span>{CLINIC_INFO.phoneDisplay}</span>
                  </a>
                </div>

                <p className="price-footnote">
                  *Includes biomechanical exam, 3D spine scan and hands-on
                  therapy. Follow-up sessions are quoted clearly upfront.
                </p>
              </div>
            </div>
          </div>

          {/* Right Scroll-Progress Timeline */}
          <div className="first-visit-timeline" ref={timelineRef}>
            <div className="timeline-track" aria-hidden="true">
              <motion.div
                className="timeline-progress"
                style={{ scaleY: lineScaleY, originY: 0 }}
              />
            </div>

            <div className="timeline-steps">
              {FIRST_VISIT_STEPS.map((item, idx) => (
                <motion.div
                  key={item.step}
                  className="timeline-step-card"
                  initial={{ opacity: 0.35, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.6 }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                >
                  <div className="timeline-node tnum">{item.step}</div>
                  <div className="timeline-content">
                    <h3 className="timeline-title">{item.title}</h3>
                    <p className="timeline-desc">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
