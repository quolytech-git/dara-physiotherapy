import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Check, Star } from 'lucide-react';
import SectionBar from '../components/SectionBar.jsx';
import {
  CLINIC_INFO,
  SERVICES,
  SMILE_TRANSFORMATIONS,
  TEAM_MEMBERS,
  TREATMENTS,
} from '../data/clinicData.js';
import AboutSection from '../components/AboutSection.jsx';
import TechnologySection from '../components/TechnologySection.jsx';
import TeamSection from '../components/TeamSection.jsx';
import StoriesSection from '../components/StoriesSection.jsx';
import PricingSection from '../components/PricingSection.jsx';
import ContactSection from '../components/ContactSection.jsx';
import LocationSection from '../components/LocationSection.jsx';
import FaqSection from '../components/FaqSection.jsx';
import VideoSection from '../components/VideoSection.jsx';
import './SecondaryPages.css';

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
};

function BackButton({ onNavigate, label = 'Back to home', to = '/' }) {
  return (
    <a
      href={to}
      className="subpage-back"
      onClick={(e) => {
        e.preventDefault();
        onNavigate(to);
      }}
    >
      <ArrowLeft size={15} />
      <span>{label}</span>
    </a>
  );
}

export function ServicesPage({ onNavigate }) {
  return (
    <div className="subpage-wrap">
      <div className="container subpage-hero">
        <BackButton onNavigate={onNavigate} />
        <SectionBar label="All services" number="01" />
        <motion.h1 className="editorial-heading" {...fadeUp}>
          <span className="line-sans">Care for every</span>
          <span className="line-serif">kind of movement.</span>
        </motion.h1>
        <motion.p
          className="subpage-lead"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          Six core physiotherapy disciplines under one roof in Tirana,
          delivered by the same calm team.
        </motion.p>
      </div>

      <div className="container subpage-services-list">
        {SERVICES.map((service, idx) => (
          <motion.section
            key={service.id}
            id={service.slug}
            className="subpage-service-row"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: idx * 0.04 }}
          >
            <div className="subpage-service-img-box">
              <img src={service.image} alt={service.title} loading="lazy" />
            </div>
            <div className="subpage-service-body">
              <span className="tnum subpage-num">{service.id}</span>
              <h2>{service.title}</h2>
              <p className="subpage-service-desc">{service.description}</p>
              <p className="subpage-service-details">{service.details}</p>
              <div className="subpage-row-actions">
                <a
                  href={`/services/${service.slug}`}
                  className="btn-primary-box"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/services/${service.slug}`);
                  }}
                >
                  <span>Explore {service.title.toLowerCase()}</span>
                  <span className="arrow-box">
                    <ArrowUpRight size={18} />
                  </span>
                </a>
                <a
                  href="/contact#appointment"
                  className="btn-pill-outline"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact#appointment');
                  }}
                >
                  <span>Book visit</span>
                </a>
              </div>
            </div>
          </motion.section>
        ))}
      </div>

      <PricingSection onNavigate={onNavigate} />
    </div>
  );
}

export function ServiceDetailPage({ slug, onNavigate }) {
  const service = SERVICES.find((s) => s.slug === slug) || SERVICES[0];

  return (
    <div className="subpage-wrap">
      <div className="container subpage-hero">
        <BackButton
          onNavigate={onNavigate}
          label="All services"
          to="/services"
        />
        <SectionBar label="Service" number={service.id} />

        <div className="treatment-detail-grid">
          <motion.div
            className="subpage-portrait-visual"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <img src={service.image} alt={service.title} />
          </motion.div>

          <motion.div className="treatment-detail-body" {...fadeUp}>
            <span className="tnum subpage-num">Discipline {service.id}</span>
            <h1 className="treatment-detail-title">{service.title}</h1>
            <p className="treatment-detail-desc">{service.description}</p>
            <p className="treatment-detail-overview">{service.details}</p>

            {service.highlights && (
              <ul className="treatment-detail-highlights">
                {service.highlights.map((item) => (
                  <li key={item}>
                    <span className="pricing-check">
                      <Check size={14} strokeWidth={2.4} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            <a
              href="/contact#appointment"
              className="btn-primary-box"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact#appointment');
              }}
            >
              <span>Book {service.title.toLowerCase()}</span>
              <span className="arrow-box">
                <ArrowUpRight size={18} />
              </span>
            </a>
          </motion.div>
        </div>
      </div>

      <VideoSection onNavigate={onNavigate} />
    </div>
  );
}

export function AboutPage({ onNavigate }) {
  return (
    <div className="subpage-wrap">
      <div className="container subpage-hero">
        <BackButton onNavigate={onNavigate} />
        <motion.h1 className="editorial-heading" {...fadeUp}>
          <span className="line-sans">Calm, modern</span>
          <span className="line-serif">physiotherapy.</span>
        </motion.h1>
      </div>
      <AboutSection />
      <TeamSection onNavigate={onNavigate} />
      <TechnologySection />
      <VideoSection onNavigate={onNavigate} />
      <StoriesSection />
    </div>
  );
}

export function ContactPage() {
  return (
    <div className="subpage-wrap">
      <ContactSection />
      <LocationSection />
      <FaqSection />
    </div>
  );
}

export function TreatmentDetailPage({ slug, onNavigate }) {
  const treatment = TREATMENTS.find((t) => t.slug === slug) || TREATMENTS[0];

  return (
    <div className="subpage-wrap">
      <div className="container subpage-hero">
        <BackButton onNavigate={onNavigate} />
        <SectionBar label="Treatment" number={treatment.id} />

        <div className="treatment-detail-grid">
          <motion.div
            className="treatment-detail-visual"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <img src={treatment.image} alt={treatment.title} />
          </motion.div>

          <motion.div className="treatment-detail-body" {...fadeUp}>
            <span className="tnum subpage-num">Treatment {treatment.id}</span>
            <h1 className="treatment-detail-title">{treatment.title}</h1>
            <p className="treatment-detail-desc">{treatment.description}</p>
            <p className="treatment-detail-overview">{treatment.overview}</p>

            <div className="treatment-detail-meta">
              <div>
                <span className="meta-label">Session length</span>
                <strong className="meta-val">{treatment.time}</strong>
              </div>
              <div>
                <span className="meta-label">Typical plan</span>
                <strong className="meta-val">{treatment.visits}</strong>
              </div>
            </div>

            <ul className="treatment-detail-highlights">
              {treatment.highlights.map((item) => (
                <li key={item}>
                  <span className="pricing-check">
                    <Check size={14} strokeWidth={2.4} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <a
              href="/contact#appointment"
              className="btn-primary-box"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact#appointment');
              }}
            >
              <span>Book this treatment</span>
              <span className="arrow-box">
                <ArrowUpRight size={18} />
              </span>
            </a>
          </motion.div>
        </div>
      </div>

      <PricingSection onNavigate={onNavigate} />
    </div>
  );
}

export function TeamDetailPage({ slug, onNavigate }) {
  const member = TEAM_MEMBERS.find((m) => m.slug === slug) || TEAM_MEMBERS[0];

  return (
    <div className="subpage-wrap">
      <div className="container subpage-hero">
        <BackButton onNavigate={onNavigate} label="Meet the team" to="/about" />
        <SectionBar label="Specialist" number="05" />

        <div className="treatment-detail-grid">
          <motion.div
            className="subpage-portrait-visual"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <img src={member.image} alt={member.name} />
          </motion.div>

          <motion.div className="treatment-detail-body" {...fadeUp}>
            <span className="team-category-pill">{member.category}</span>
            <h1 className="treatment-detail-title">{member.name}</h1>
            <p className="treatment-detail-desc">{member.role}</p>
            <p className="treatment-detail-overview">{member.bio}</p>

            <div className="treatment-detail-meta">
              <div>
                <span className="meta-label">Patient rating</span>
                <strong className="meta-val" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Star size={14} fill="var(--star-gold)" color="var(--star-gold)" />
                  {member.rating} ({member.reviews})
                </strong>
              </div>
              <div>
                <span className="meta-label">Experience</span>
                <strong className="meta-val">{member.experience}</strong>
              </div>
            </div>

            <p className="subpage-education">{member.education}</p>

            <a
              href="/contact#appointment"
              className="btn-primary-box"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact#appointment');
              }}
            >
              <span>Book with {member.name.split(' ')[1]}</span>
              <span className="arrow-box">
                <ArrowUpRight size={18} />
              </span>
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export function TransformationDetailPage({ id, onNavigate }) {
  const item =
    SMILE_TRANSFORMATIONS.find((t) => t.id === id) || SMILE_TRANSFORMATIONS[0];
  const [pos, setPos] = useState(50);

  return (
    <div className="subpage-wrap">
      <div className="container subpage-hero">
        <BackButton onNavigate={onNavigate} />
        <SectionBar label="Case study" number="07" />

        <div className="treatment-detail-grid">
          <motion.div
            className="real-smile-media"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <img
              src={item.afterImage}
              alt={`${item.title} after`}
              className="real-smile-img"
            />
            <div
              className="real-smile-before-clip"
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            >
              <img
                src={item.beforeImage}
                alt={`${item.title} before`}
                className="real-smile-img"
              />
            </div>
            <div
              className="real-smile-divider"
              style={{ left: `${pos}%` }}
              aria-hidden="true"
            />
            <input
              type="range"
              min={0}
              max={100}
              value={pos}
              onChange={(e) => setPos(Number(e.target.value))}
              aria-label={`Compare before and after for ${item.title}`}
              className="real-smile-range"
            />
          </motion.div>

          <motion.div className="treatment-detail-body" {...fadeUp}>
            <span className="tnum subpage-num">Transformation case</span>
            <h1 className="treatment-detail-title">{item.title}</h1>
            <p className="treatment-detail-overview">{item.summary}</p>

            <div className="tech-specs-row">
              {item.metrics.map((m) => (
                <span key={m} className="tech-spec-pill">
                  {m}
                </span>
              ))}
            </div>

            <a
              href="/contact#appointment"
              className="btn-primary-box"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact#appointment');
              }}
            >
              <span>Book an assessment</span>
              <span className="arrow-box">
                <ArrowUpRight size={18} />
              </span>
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export function LegalPage({ title, onNavigate }) {
  return (
    <div className="subpage-wrap">
      <div className="container subpage-hero legal-page">
        <BackButton onNavigate={onNavigate} />
        <motion.h1 className="treatment-detail-title" {...fadeUp}>
          {title}
        </motion.h1>
        <p className="treatment-detail-overview">
          {CLINIC_INFO.name} ({CLINIC_INFO.addressLine1},{' '}
          {CLINIC_INFO.addressLine2}) is committed to protecting patient
          privacy, providing transparent written rehabilitation plans, and
          maintaining a step-free, accessible clinic environment for every
          visitor.
        </p>
        <p className="treatment-detail-overview">
          For any questions regarding this policy, please reach out to{' '}
          <a
            href={`mailto:${CLINIC_INFO.email}`}
            style={{ textDecoration: 'underline' }}
          >
            {CLINIC_INFO.email}
          </a>{' '}
          or call {CLINIC_INFO.phoneDisplay}.
        </p>
      </div>
    </div>
  );
}
