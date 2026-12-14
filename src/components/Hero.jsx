import { motion } from 'framer-motion';
import { ArrowUpRight, Star } from 'lucide-react';
import { ASSETS, CLINIC_INFO } from '../data/clinicData.js';
import './Hero.css';

function GoogleGIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

export default function Hero({ onNavigate, ready = true }) {
  const handleLink = (e, href) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <section className="hero" aria-label="Hero">
      {/* Sky & Clouds Background */}
      <div className="hero-bg">
        <picture>
          <source media="(max-width: 767px)" srcSet={ASSETS.skyMobile} />
          <img
            src={ASSETS.skyDesktop}
            alt=""
            className="hero-sky-img"
            loading="eager"
          />
        </picture>
        <div className="hero-bottom-fade" />
      </div>

      {/* Giant Gradient Wordmark Behind Spine */}
      <motion.div
        className="hero-wordmark-wrap"
        initial={{ opacity: 0, y: 24 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
      >
        <span className="hero-wordmark">{CLINIC_INFO.shortWordmark}</span>
      </motion.div>

      {/* Floating Glossy 3D Spine */}
      <motion.div
        className="hero-spine-wrap"
        initial={{ opacity: 0, scale: 0.92, y: 28 }}
        animate={
          ready
            ? { opacity: 1, scale: 1, y: 0 }
            : { opacity: 0, scale: 0.92, y: 28 }
        }
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
      >
        <motion.img
          src={ASSETS.spineHero}
          alt="Glossy 3D anatomical spine floating in clouds"
          className="hero-spine-img"
          loading="eager"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>

      {/* Bottom Content Grid */}
      <div className="container hero-content">
        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 24 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.14 }}
        >
          <span>Stronger movement.</span>
          <span>Gentler recovery.</span>
        </motion.h1>

        <motion.div
          className="hero-right"
          initial={{ opacity: 0, y: 24 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.22 }}
        >
          <p className="hero-subtitle">
            Calm, modern physiotherapy in Tirana for the whole family, from
            spine &amp; disc care to complete sports recovery.
          </p>

          <div className="hero-cta-row">
            <a
              href="/contact#appointment"
              className="btn-primary-box"
              onClick={(e) => handleLink(e, '/contact#appointment')}
            >
              <span>Book your first visit</span>
              <span className="arrow-box">
                <ArrowUpRight size={18} strokeWidth={2} />
              </span>
            </a>

            <a href="#reviews" className="hero-rating-pill">
              <GoogleGIcon />
              <span className="hero-rating-score tnum">4.9</span>
              <span className="hero-rating-stars" aria-label="4.9 out of 5 stars">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={13}
                    fill="var(--star-gold)"
                    color="var(--star-gold)"
                  />
                ))}
              </span>
              <span className="hero-rating-count">1,200+ Google reviews</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
