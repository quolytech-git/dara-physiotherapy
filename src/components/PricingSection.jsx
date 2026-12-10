import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import SectionBar from './SectionBar.jsx';
import { PRICING_PLANS } from '../data/clinicData.js';
import './PricingSection.css';

export default function PricingSection({ onNavigate }) {
  const handleLink = (e, href) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <section className="section pricing-section" id="pricing">
      <div className="container">
        <SectionBar label="Pricing" number="09" />

        <div className="pricing-header-grid">
          <h2 className="editorial-heading">
            <span className="line-sans">Care without</span>
            <span className="line-serif">a claim form.</span>
          </h2>
          <p className="pricing-intro">
            One flat monthly rate covers your routine physiotherapy &amp;
            chiropractic sessions, and takes 20% off extra treatments. No
            claim forms, no annual limit.
          </p>
        </div>

        <div className="pricing-grid">
          {PRICING_PLANS.map((plan, idx) => (
            <motion.div
              key={plan.id}
              className={`pricing-card ${plan.popular ? 'is-popular' : ''}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <div className="pricing-card-top">
                <div className="pricing-title-row">
                  <h3 className="pricing-name">{plan.name}</h3>
                  {plan.popular && (
                    <span className="pricing-popular-pill">Most popular</span>
                  )}
                </div>
                <p className="pricing-subtitle">{plan.subtitle}</p>
              </div>

              <div className="pricing-price-block">
                <div className="pricing-price-row">
                  <span className="pricing-amount tnum">{plan.price}</span>
                  <span className="pricing-period">{plan.period}</span>
                </div>
                <span className="pricing-savings-pill">{plan.savings}</span>
              </div>

              <ul className="pricing-features">
                {plan.features.map((feat) => (
                  <li key={feat} className="pricing-feature-item">
                    <span className="pricing-check">
                      <Check size={14} strokeWidth={2.4} />
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <a
                href="/contact#appointment"
                onClick={(e) => handleLink(e, '/contact#appointment')}
                className={`pricing-cta ${
                  plan.popular ? 'pricing-cta--dark' : 'pricing-cta--light'
                }`}
              >
                <span>{plan.cta}</span>
                <ArrowUpRight size={16} />
              </a>
            </motion.div>
          ))}
        </div>

        <div className="pricing-trust-strip">
          <span>0% finance over 12 months</span>
          <span aria-hidden="true">·</span>
          <span>Cancel anytime</span>
          <span aria-hidden="true">·</span>
          <span>Written quote before treatment</span>
        </div>
      </div>
    </section>
  );
}
