import { motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Phone, Star } from 'lucide-react';
import SectionBar from './SectionBar.jsx';
import { ASSETS, CLINIC_INFO } from '../data/clinicData.js';
import './FinalCtaFooter.css';

export default function FinalCtaFooter({ onNavigate }) {
  const handleLink = (e, href) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="final-sky-wrapper">
      {/* Sky & Clouds Background */}
      <div className="final-sky-bg" aria-hidden="true">
        <picture>
          <source media="(max-width: 767px)" srcSet={ASSETS.skyMobile} />
          <img src={ASSETS.skyDesktop} alt="" className="final-sky-img" />
        </picture>
        <div className="final-top-fade" />
      </div>

      {/* Section 13: Final CTA */}
      <section className="section final-cta-section" id="book-visit">
        <div className="container">
          <SectionBar label="Book a visit" number="13" />

          <div className="final-cta-inner">
            <motion.div
              className="final-spine-wrap"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <img
                src={ASSETS.footerSkeleton}
                alt="Anatomical human skeleton physiotherapy posture model"
                className="final-spine-img"
                loading="lazy"
              />
              <span
                className="skeleton-joint-node"
                style={{ top: '20%', left: '50%' }}
                aria-hidden="true"
              />
              <span
                className="skeleton-joint-node"
                style={{ top: '23%', left: '38%' }}
                aria-hidden="true"
              />
              <span
                className="skeleton-joint-node"
                style={{ top: '23%', left: '62%' }}
                aria-hidden="true"
              />
              <span
                className="skeleton-joint-node"
                style={{ top: '42%', left: '50%' }}
                aria-hidden="true"
              />
              <span
                className="skeleton-joint-node"
                style={{ top: '71%', left: '45.5%' }}
                aria-hidden="true"
              />
              <span
                className="skeleton-joint-node"
                style={{ top: '71%', left: '54.5%' }}
                aria-hidden="true"
              />
            </motion.div>

            <div className="final-next-pill">
              <span className="online-dot" />
              <span>Next available: tomorrow, 9:30 am</span>
            </div>

            <h2 className="editorial-heading final-cta-heading">
              <span className="line-sans">Ready for a calmer</span>
              <span className="line-serif">kind of recovery?</span>
            </h2>

            <p className="final-cta-sub">
              New patients welcome in Tirana. Most first assessments are
              available within the week.
            </p>

            <div className="final-cta-buttons">
              <a
                href="/contact#appointment"
                className="btn-primary-box"
                onClick={(e) => handleLink(e, '/contact#appointment')}
              >
                <span>Book your first visit</span>
                <span className="arrow-box">
                  <ArrowUpRight size={18} />
                </span>
              </a>
              <a href={CLINIC_INFO.phoneHref} className="btn-pill-outline">
                <Phone size={15} />
                <span>Call {CLINIC_INFO.phoneDisplay}</span>
              </a>
            </div>

            <div className="final-trust-line">
              <span className="final-stars">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={13}
                    fill="var(--star-gold)"
                    color="var(--star-gold)"
                  />
                ))}
              </span>
              <span className="tnum">
                4.9 from 1,200+ reviews · No referral needed · Same-day acute
                slots
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-top-cta">
            <span className="footer-hours-note">
              Tirana studio · open Mon–Sat
            </span>
            <h3 className="footer-top-title">
              Stronger movement, gentler recovery.
            </h3>
            <p className="footer-top-sub">
              Book a calm first assessment. A real person from our front desk
              confirms your time within one working day.
            </p>
            <div className="footer-top-actions">
              <a
                href="/contact#appointment"
                className="btn-primary-box"
                onClick={(e) => handleLink(e, '/contact#appointment')}
              >
                <span>Book a visit</span>
                <span className="arrow-box">
                  <ArrowUpRight size={18} />
                </span>
              </a>
              <a href={CLINIC_INFO.phoneHref} className="btn-pill-outline">
                <Phone size={15} />
                <span>Call {CLINIC_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="footer-glass-card">
            <div className="footer-columns">
              <div className="footer-col-brand">
                <a
                  href="/"
                  className="footer-brand-name"
                  onClick={(e) => handleLink(e, '/')}
                >
                  {CLINIC_INFO.name}
                </a>
                <p className="footer-brand-desc">
                  Calm, modern physiotherapy &amp; spine care in Tirana,
                  Albania.
                </p>
                <div className="footer-socials">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="footer-social-btn"
                  >
                    IG
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    className="footer-social-btn"
                  >
                    FB
                  </a>
                  <a
                    href="https://tiktok.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="TikTok"
                    className="footer-social-btn"
                  >
                    TT
                  </a>
                  <a
                    href="https://google.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Google"
                    className="footer-social-btn"
                  >
                    G
                  </a>
                </div>
              </div>

              <div className="footer-col">
                <span className="footer-col-title">Explore</span>
                <a
                  href="/services"
                  onClick={(e) => handleLink(e, '/services')}
                >
                  Services
                </a>
                <a href="/about" onClick={(e) => handleLink(e, '/about')}>
                  About
                </a>
                <a href="#team">Our team</a>
                <a href="#reviews">Reviews</a>
                <a href="#faq">FAQ</a>
              </div>

              <div className="footer-col">
                <span className="footer-col-title">Visit</span>
                <span>{CLINIC_INFO.addressLine1}</span>
                <span>{CLINIC_INFO.addressLine2}</span>
                <a
                  href={CLINIC_INFO.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-inline-arrow"
                >
                  <span>Get directions</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>

              <div className="footer-col">
                <span className="footer-col-title">Contact</span>
                <a href={CLINIC_INFO.phoneHref} className="tnum">
                  {CLINIC_INFO.phoneDisplay}
                </a>
                <a href={`mailto:${CLINIC_INFO.email}`}>{CLINIC_INFO.email}</a>
              </div>

              <div className="footer-col">
                <span className="footer-col-title">Hours</span>
                <span>Mon – Fri 8:00 – 19:00</span>
                <span>Saturday 9:00 – 15:00</span>
                <span>Sunday Closed</span>
              </div>
            </div>

            <div className="footer-legal-bar">
              <span>© 2026 {CLINIC_INFO.name}</span>
              <div className="footer-legal-links">
                <a href="/privacy" onClick={(e) => handleLink(e, '/privacy')}>
                  Privacy
                </a>
                <a href="/terms" onClick={(e) => handleLink(e, '/terms')}>
                  Terms
                </a>
                <a
                  href="/accessibility"
                  onClick={(e) => handleLink(e, '/accessibility')}
                >
                  Accessibility
                </a>
              </div>
              <button
                type="button"
                className="footer-back-top"
                onClick={scrollToTop}
              >
                <span>Back to top</span>
                <ArrowUp size={14} />
              </button>
            </div>
          </div>

          <div className="footer-wordmark-wrap" aria-hidden="true">
            <span className="footer-wordmark">{CLINIC_INFO.shortWordmark}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
