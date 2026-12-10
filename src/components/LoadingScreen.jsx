import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ASSETS } from '../data/clinicData.js';
import './LoadingScreen.css';

const STAGES = [
  { threshold: 0, text: 'Initializing 3D spine scan...' },
  { threshold: 35, text: 'Mapping cervical & lumbar posture...' },
  { threshold: 72, text: 'Preparing your recovery studio...' },
  { threshold: 95, text: 'Ready' },
];

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setVisible(false);
      onComplete?.();
      return undefined;
    }

    document.body.style.overflow = 'hidden';

    const start = performance.now();
    const duration = 2200;
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Ease out cubic for realistic telemetry feel
      const eased = 1 - Math.pow(1 - t, 3);
      const pct = Math.round(eased * 100);
      setProgress(pct);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          document.body.style.overflow = '';
          onComplete?.();
        }, 260);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.overflow = '';
    };
  }, [onComplete]);

  const handleSkip = () => {
    setVisible(false);
    document.body.style.overflow = '';
    onComplete?.();
  };

  const currentStage =
    [...STAGES].reverse().find((s) => progress >= s.threshold) || STAGES[0];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loader-overlay"
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          aria-label="Loading Dara Physiotherapy"
          role="status"
        >
          {/* Ambient Sky Glow */}
          <div className="loader-sky-ambient" aria-hidden="true" />

          {/* Top Bar */}
          <div className="loader-top-bar">
            <span className="loader-eyebrow">
              <span aria-hidden="true">*</span>
              <span>Dara Physiotherapy · Tiranë</span>
            </span>
            <button
              type="button"
              className="loader-skip-btn"
              onClick={handleSkip}
            >
              Skip intro
            </button>
          </div>

          {/* Center Mini-Clip Stage */}
          <div className="loader-center-stage">
            <motion.div
              className="loader-spine-card"
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Giant subtle background monogram */}
              <span className="loader-bg-word" aria-hidden="true">
                DARA
              </span>

              <div className="loader-spine-frame">
                <img
                  src={ASSETS.spineHero}
                  alt=""
                  className="loader-spine-img"
                />

                {/* Animated 3D Scan Beam */}
                <motion.div
                  className="loader-scan-beam"
                  animate={{ top: ['8%', '88%', '8%'] }}
                  transition={{
                    duration: 2.1,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />

                {/* Sequential Joint Alignment Nodes */}
                <motion.span
                  className="loader-node"
                  style={{ top: '18%', left: '50%' }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.35, duration: 0.3 }}
                />
                <motion.span
                  className="loader-node"
                  style={{ top: '46%', left: '52%' }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.75, duration: 0.3 }}
                />
                <motion.span
                  className="loader-node"
                  style={{ top: '76%', left: '49%' }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 1.15, duration: 0.3 }}
                />
              </div>
            </motion.div>

            <motion.div
              className="loader-title-block"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15 }}
            >
              <h2 className="loader-headline">
                <span className="loader-sans">Aligning </span>
                <em className="loader-serif">your movement</em>
              </h2>
              <p className="loader-sub">Physiotherapy &amp; Chiropractic Care</p>
            </motion.div>
          </div>

          {/* Bottom Progress Telemetry */}
          <div className="loader-bottom-bar">
            <div className="loader-meta-row">
              <span className="loader-status-text">{currentStage.text}</span>
              <span className="loader-percent tnum">
                {String(progress).padStart(2, '0')}%
              </span>
            </div>
            <div className="loader-progress-track">
              <div
                className="loader-progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
