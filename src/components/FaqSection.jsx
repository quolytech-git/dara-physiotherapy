import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, MessageCircle, Phone, Plus } from 'lucide-react';
import SectionBar from './SectionBar.jsx';
import { CLINIC_INFO, FAQ_ITEMS } from '../data/clinicData.js';
import './FaqSection.css';

const CATEGORIES = ['All', 'Costs', 'Your visit', 'Comfort & care'];

export default function FaqSection() {
  const [category, setCategory] = useState('All');
  const [openQuestion, setOpenQuestion] = useState(FAQ_ITEMS[0].question);

  const filtered =
    category === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === category);

  const toggle = (q) => {
    setOpenQuestion((prev) => (prev === q ? null : q));
  };

  return (
    <section className="section faq-section" id="faq">
      <div className="container">
        <SectionBar label="Questions" number="10" />

        <div className="faq-grid">
          {/* Left Column */}
          <div className="faq-left">
            <h2 className="editorial-heading">
              <span className="line-sans">Questions,</span>
              <span className="line-serif">answered.</span>
            </h2>
            <p className="faq-sub">
              Straight answers to what patients ask us most. Anything else,
              just ask.
            </p>

            <div className="faq-support-card">
              <div className="faq-support-top">
                <span className="online-dot" />
                <span className="faq-support-status">
                  Our front desk usually replies within the hour.
                </span>
              </div>
              <h3 className="faq-support-title">Still unsure?</h3>
              <div className="faq-support-actions">
                <a href={CLINIC_INFO.phoneHref} className="btn-pill-outline">
                  <Phone size={15} />
                  <span>Call us</span>
                </a>
                <a
                  href={CLINIC_INFO.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-pill-outline"
                >
                  <MessageCircle size={15} />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Filter Tabs + Accordions */}
          <div className="faq-right">
            <div className="faq-tabs" role="tablist">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={category === cat}
                  className={`faq-tab-pill ${
                    category === cat ? 'is-active' : ''
                  }`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="faq-list">
              {filtered.map((item) => {
                const isOpen = openQuestion === item.question;
                return (
                  <div
                    key={item.question}
                    className={`faq-item ${isOpen ? 'is-open' : ''}`}
                  >
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => toggle(item.question)}
                    >
                      <span className="faq-question">{item.question}</span>
                      <span
                        className={`faq-plus ${isOpen ? 'is-rotated' : ''}`}
                        aria-hidden="true"
                      >
                        <Plus size={18} />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.25,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          style={{ overflow: 'hidden' }}
                        >
                          <div className="faq-answer-wrap">
                            <p className="faq-answer">{item.answer}</p>
                            {item.linkLabel && (
                              <a href={item.linkHref} className="faq-inline-link">
                                <span>{item.linkLabel}</span>
                                <ArrowRight size={14} />
                              </a>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
