import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ASSETS } from '../data/clinicData.js';
import './LoadingScreen.css';

const WORDS = ['Posture', 'Balance', 'Recovery'];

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
    const duration = 2300;
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          document.body.style.overflow = '';
          onComplete?.();
        }, 280);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.overflow = '';
    };
  }, [onComplete]);

  const activeWord =
    progress < 36 ? WORDS[0] : progress < 74 ? WORDS[1] : WORDS[2];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loader-overlay"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.78, ease: [0.76, 0, 0.24, 1] },
          }}
          aria-label="Loading Dara Physiotherapy"
          role="status"
        >
          {/* Top Editorial Bar */}
          <div className="loader-top-bar">
            <span className="loader-eyebrow">
              <span aria-hidden="true">*</span>
              <span>Dara Physiotherapy</span>
            </span>
            <span className="loader-location-tag">Tiranë, Albania</span>
          </div>

          {/* Center Creative Editorial Stage */}
          <div className="loader-center-stage">
            <div className="loader-visual-row">
              {/* Left Kinetic Editorial Title */}
              <div className="loader-title-col">
                <div className="loader-mask-line">
                  <motion.span
                    className="loader-sans"
                    initial={{ y: '100%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  >
                    Stronger
                  </motion.span>
                </div>
                <div className="loader-mask-line">
                  <motion.em
                    className="loader-serif"
                    initial={{ y: '100%' }}
                    animate={{ y: '0%' }}
                    transition={{
                      duration: 0.7,
                      delay: 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    movement.
                  </motion.em>
                </div>
              </div>

              {/* Center Obsidian Black Portal with Floating 3D Spine */}
              <motion.div
                className="loader-obsidian-portal"
                initial={{ scale: 0.86, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="loader-portal-ring" aria-hidden="true" />
                <span className="loader-portal-word" aria-hidden="true">
                  DARA
                </span>
                <motion.img
                  src={ASSETS.spineHero}
                  alt=""
                  className="loader-spine-img"
                  initial={{ y: 18, opacity: 0, scale: 0.92 }}
                  animate={{ y: [0, -8, 0], opacity: 1, scale: 1 }}
                  transition={{
                    opacity: { duration: 0.6, delay: 0.15 },
                    scale: { duration: 0.6, delay: 0.15 },
                    y: { duration: 3.4, repeat: Infinity, ease: 'easeInOut' },
                  }}
                />
              </motion.div>

              {/* Right Kinetic Editorial Title */}
              <div className="loader-title-col loader-title-col--right">
                <div className="loader-mask-line">
                  <motion.span
                    className="loader-sans"
                    initial={{ y: '100%' }}
                    animate={{ y: '0%' }}
                    transition={{
                      duration: 0.65,
                      delay: 0.14,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    Gentler
                  </motion.span>
                </div>
                <div className="loader-mask-line">
                  <motion.em
                    className="loader-serif"
                    initial={{ y: '100%' }}
                    animate={{ y: '0%' }}
                    transition={{
                      duration: 0.7,
                      delay: 0.22,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    recovery.
                  </motion.em>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Minimal Black Progress Strip */}
          <div className="loader-bottom-bar">
            <div className="loader-meta-row">
              <div className="loader-word-pill">
                <span className="online-dot" />
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeWord}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                  >
                    {activeWord}
                  </motion.span>
                </AnimatePresence>
              </div>
              <span className="loader-percent tnum">
                {String(progress).padStart(2, '0')}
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
