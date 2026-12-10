import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import SectionBar from './SectionBar.jsx';
import { CLINIC_VIDEOS } from '../data/clinicData.js';
import './VideoSection.css';

export default function VideoSection({ onNavigate }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);

  const active = CLINIC_VIDEOS[activeIdx];

  const handleTogglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleToggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  const handleSelectTab = (idx) => {
    setActiveIdx(idx);
    setIsPlaying(false);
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
          <div className="video-player-wrap">
            <video
              key={active.id}
              ref={videoRef}
              src={active.videoUrl}
              poster={active.poster}
              muted={isMuted}
              playsInline
              loop
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              className="video-element"
            />

            <div className="video-overlay-controls">
              <button
                type="button"
                className="video-play-btn"
                onClick={handleTogglePlay}
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
              >
                {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                <span>{isPlaying ? 'Pause' : 'Play clip'}</span>
              </button>

              <div className="video-right-controls">
                <span className="video-duration-pill tnum">
                  {active.duration}
                </span>
                <button
                  type="button"
                  className="video-mute-btn"
                  onClick={handleToggleMute}
                  aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                >
                  {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>
              </div>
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
