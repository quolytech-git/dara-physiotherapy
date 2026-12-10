import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Pause, Play, Sparkles } from 'lucide-react';
import SectionBar from './SectionBar.jsx';
import { CLINIC_VIDEOS } from '../data/clinicData.js';
import './VideoSection.css';

export default function VideoSection({ onNavigate }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const active = CLINIC_VIDEOS[activeIdx];

  useEffect(() => {
    if (!isPlaying) return undefined;
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveIdx((i) => (i + 1) % CLINIC_VIDEOS.length);
          return 0;
        }
        return prev + 1.25;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleTogglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  const handleSelectTab = (idx) => {
    setActiveIdx(idx);
    setProgress(0);
    setIsPlaying(true);
  };

  const handleLink = (e, href) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <section className="section video-section" id="clinic-video">
      <div className="container">
        <SectionBar label="Inside the clinic" number="07b" />

        <div className="video-header-grid">
          <h2 className="editorial-heading">
            <span className="line-sans">See how we</span>
            <span className="line-serif">help you move.</span>
          </h2>
          <p className="video-intro">
            Take a quiet look inside our Tirana studio, our 3D spine scan, and
            how an unhurried session feels.
          </p>
        </div>

        <div className="video-stage-card">
          <div
            className="video-player-wrap"
            onClick={handleTogglePlay}
            role="button"
            tabIndex={0}
            aria-label={isPlaying ? 'Pause clinic reel' : 'Play clinic reel'}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleTogglePlay();
              }
            }}
          >
            {CLINIC_VIDEOS.map((clip, idx) => {
              const isCurrent = idx === activeIdx;
              return (
                <motion.img
                  key={clip.id}
                  src={clip.poster}
                  alt={clip.title}
                  className="video-element"
                  initial={false}
                  animate={{
                    opacity: isCurrent ? 1 : 0,
                    scale: isCurrent && isPlaying ? 1.07 : 1,
                  }}
                  transition={{
                    opacity: { duration: 0.45 },
                    scale: { duration: 8, ease: 'linear' },
                  }}
                />
              );
            })}

            <div className="video-scrim" aria-hidden="true" />

            {/* Top Live Reel Indicator */}
            <div className="video-top-badge">
              <Sparkles size={13} />
              <span>{isPlaying ? 'Playing studio reel' : 'Studio reel'}</span>
            </div>

            {/* Progress Bar */}
            <div className="video-reel-progress-track" aria-hidden="true">
              <div
                className="video-reel-progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div
              className="video-overlay-controls"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="video-play-btn"
                onClick={handleTogglePlay}
                aria-label={isPlaying ? 'Pause clip' : 'Play clip'}
              >
                {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                <span>{isPlaying ? 'Pause' : 'Play clip'}</span>
              </button>

              <span className="video-duration-pill tnum">
                {active.duration}
              </span>
            </div>
          </div>

          <div className="video-info-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                className="video-info-body"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24 }}
              >
                <span className="video-clip-eyebrow tnum">
                  Clip 0{activeIdx + 1} / 0{CLINIC_VIDEOS.length}
                </span>
                <h3 className="video-clip-title">{active.title}</h3>
                <p className="video-clip-desc">{active.description}</p>
              </motion.div>
            </AnimatePresence>

            <a
              href="/contact#appointment"
              className="btn-primary-box"
              onClick={(e) => handleLink(e, '/contact#appointment')}
            >
              <span>Book a studio visit</span>
              <span className="arrow-box">
                <ArrowUpRight size={18} />
              </span>
            </a>
          </div>
        </div>

        <div className="video-tabs-grid" role="tablist">
          {CLINIC_VIDEOS.map((clip, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={clip.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`video-tab-btn ${isActive ? 'is-active' : ''}`}
                onClick={() => handleSelectTab(idx)}
              >
                <div className="video-tab-line">
                  {isActive && (
                    <motion.div
                      layoutId="video-tab-active-line"
                      className="video-tab-line-fill"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    />
                  )}
                </div>
                <div className="video-tab-meta">
                  <span className="video-tab-label">{clip.tabLabel}</span>
                  <span className="video-tab-dur tnum">{clip.duration}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
