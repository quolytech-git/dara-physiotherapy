import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Star } from 'lucide-react';
import SectionBar from './SectionBar.jsx';
import { TEAM_MEMBERS } from '../data/clinicData.js';
import './TeamSection.css';

const TABS = ['All', 'Spine & posture', 'Specialists'];

export default function TeamSection({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('All');

  const filtered =
    activeTab === 'All'
      ? TEAM_MEMBERS
      : TEAM_MEMBERS.filter((m) => m.category === activeTab);

  const handleLink = (e, href) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <section className="section team-section" id="team">
      <div className="container">
        <SectionBar label="Our team" number="05" />

        <div className="team-header-row">
          <h2 className="editorial-heading">
            <span className="line-sans">The people</span>
            <span className="line-serif">behind your recovery.</span>
          </h2>

          <div className="team-tabs" role="tablist">
            {TABS.map((tab) => {
              const isActive = tab === activeTab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`team-tab-btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  <span>{tab}</span>
                  {isActive && (
                    <motion.span
                      layoutId="team-tab-underline"
                      className="team-tab-underline"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="team-grid">
          {filtered.map((member, idx) => (
            <motion.a
              key={member.name}
              layout
              href={`/team/${member.slug}`}
              onClick={(e) => handleLink(e, `/team/${member.slug}`)}
              className={`team-card ${idx % 2 === 1 ? 'is-staggered' : ''}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <div className="team-portrait-box">
                <img
                  src={member.image}
                  alt={member.name}
                  className="team-portrait-img"
                  loading="lazy"
                />
                <span className="team-card-arrow">
                  <ArrowUpRight size={16} />
                </span>
              </div>

              <div className="team-card-body">
                <div className="team-card-top">
                  <h3 className="team-name">{member.name}</h3>
                  <span className="team-category-pill">{member.category}</span>
                </div>
                <p className="team-role">{member.role}</p>

                <div className="team-meta-row">
                  <span className="team-rating tnum">
                    <Star
                      size={13}
                      fill="var(--star-gold)"
                      color="var(--star-gold)"
                    />
                    <strong>{member.rating}</strong>
                    <span className="team-reviews">{member.reviews}</span>
                  </span>
                  <span className="team-exp">{member.experience}</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
