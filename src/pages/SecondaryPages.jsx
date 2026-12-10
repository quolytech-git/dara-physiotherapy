import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { SERVICES, TREATMENTS } from '../data/clinicData.js';
import AboutSection from '../components/AboutSection.jsx';
import TechnologySection from '../components/TechnologySection.jsx';
import TeamSection from '../components/TeamSection.jsx';
import StoriesSection from '../components/StoriesSection.jsx';
import PricingSection from '../components/PricingSection.jsx';
import ContactSection from '../components/ContactSection.jsx';
import LocationSection from '../components/LocationSection.jsx';
import FaqSection from '../components/FaqSection.jsx';
import './SecondaryPages.css';

export function ServicesPage({ onNavigate }) {
  return (
    <div className="subpage-wrap">
      <div className="container subpage-hero">
        <a
          href="/"
          className="subpage-back"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
        >
          <ArrowLeft size={15} />
          <span>Back to home</span>
        </a>
        <h1 className="editorial-heading">
          <span className="line-sans">Care for every</span>
          <span className="line-serif">kind of smile.</span>
        </h1>
        <p className="subpage-lead">
          Six core dental disciplines under one roof in Brookfield, delivered
          by the same calm team.
        </p>
      </div>

      <div className="container subpage-services-list">
        {SERVICES.map((service) => (
          <section
            key={service.id}
            id={service.slug}
            className="subpage-service-row"
          >
            <div className="subpage-service-img-box">
              <img src={service.image} alt={service.title} loading="lazy" />
            </div>
            <div className="subpage-service-body">
              <span className="tnum subpage-num">{service.id}</span>
              <h2>{service.title}</h2>
              <p className="subpage-service-desc">{service.description}</p>
              <p className="subpage-service-details">{service.details}</p>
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
            </div>
          </section>
        ))}
      </div>

      <PricingSection onNavigate={onNavigate} />
    </div>
  );
}

export function AboutPage({ onNavigate }) {
  return (
    <div className="subpage-wrap">
      <div className="container subpage-hero">
        <a
          href="/"
          className="subpage-back"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
        >
          <ArrowLeft size={15} />
          <span>Back to home</span>
        </a>
        <h1 className="editorial-heading">
          <span className="line-sans">Calm, modern</span>
          <span className="line-serif">dentistry.</span>
        </h1>
      </div>
      <AboutSection />
      <TeamSection onNavigate={onNavigate} />
      <TechnologySection />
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
  const treatment =
    TREATMENTS.find((t) => t.slug === slug) || TREATMENTS[0];

  return (
    <div className="subpage-wrap">
      <div className="container subpage-hero">
        <a
          href="/"
          className="subpage-back"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
        >
          <ArrowLeft size={15} />
          <span>Back to home</span>
        </a>

        <div className="treatment-detail-grid">
          <div className="treatment-detail-visual">
            <img src={treatment.image} alt={treatment.title} />
          </div>

          <div className="treatment-detail-body">
            <span className="tnum subpage-num">Treatment {treatment.id}</span>
            <h1 className="treatment-detail-title">{treatment.title}</h1>
            <p className="treatment-detail-desc">{treatment.description}</p>
            <p className="treatment-detail-overview">{treatment.overview}</p>

            <div className="treatment-detail-meta">
              <div>
                <span className="meta-label">Treatment time</span>
                <strong className="meta-val">{treatment.time}</strong>
              </div>
              <div>
                <span className="meta-label">Visits</span>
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
          </div>
        </div>
      </div>
    </div>
  );
}

export function LegalPage({ title, onNavigate }) {
  return (
    <div className="subpage-wrap">
      <div className="container subpage-hero legal-page">
        <a
          href="/"
          className="subpage-back"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
        >
          <ArrowLeft size={15} />
          <span>Back to home</span>
        </a>
        <h1 className="treatment-detail-title">{title}</h1>
        <p className="treatment-detail-overview">
          DentaCure Clinic (24 Willow Street, Brookfield) is committed to
          protecting patient privacy, providing transparent written treatment
          plans, and maintaining a step-free, accessible clinic environment for
          every visitor.
        </p>
        <p className="treatment-detail-overview">
          For any questions regarding this policy, please reach out to{' '}
          <a href="mailto:hello@dentacure.com" style={{ textDecoration: 'underline' }}>
            hello@dentacure.com
          </a>{' '}
          or call (555) 012-3456.
        </p>
      </div>
    </div>
  );
}
