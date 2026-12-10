import { useState, useRef } from 'react';
import { MoveHorizontal } from 'lucide-react';
import SectionBar from './SectionBar.jsx';
import { RESULTS_CASES } from '../data/clinicData.js';
import './ResultsSection.css';

export default function ResultsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [position, setPosition] = useState(50);
  const stageRef = useRef(null);

  const activeCase = RESULTS_CASES[activeIdx];

  const updatePositionFromClientX = (clientX) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(0, Math.min(100, pct)));
  };

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (e.buttons !== 1 && e.pointerType === 'mouse') return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      updatePositionFromClientX(e.clientX);
    }
  };

  const handleSelectCase = (idx) => {
    setActiveIdx(idx);
    setPosition(50);
  };

  return (
    <section className="section results-section" id="results">
      <div className="container">
        <SectionBar label="Results" number="07" />

        <div className="results-header-grid">
          <h2 className="editorial-heading">
            <span className="line-sans">Real recovery,</span>
            <span className="line-serif">real results.</span>
          </h2>
          <p className="results-intro">
            Real patients, shown with their consent. Drag the line to see the
            change.
          </p>
        </div>

        {/* Interactive Before/After Comparison Stage */}
        <div
          className="results-slider-stage"
          ref={stageRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
        >
          {/* After Image (Full Base) */}
          <img
            src={activeCase.afterImage}
            alt={`${activeCase.label} after treatment`}
            className="results-img results-img-after"
            draggable={false}
          />

          {/* Before Image (Clipped by position) */}
          <div
            className="results-before-clip"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <img
              src={activeCase.beforeImage}
              alt={`${activeCase.label} before treatment`}
              className="results-img results-img-before"
              draggable={false}
            />
          </div>

          <span className="results-badge results-badge--before">BEFORE</span>
          <span className="results-badge results-badge--after">AFTER</span>

          {/* Vertical Divider Line & Handle */}
          <div
            className="results-divider-line"
            style={{ left: `${position}%` }}
            aria-hidden="true"
          >
            <div className="results-divider-handle">
              <MoveHorizontal size={18} />
            </div>
          </div>

          {/* Accessible Range Input */}
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(position)}
            onChange={(e) => setPosition(Number(e.target.value))}
            aria-label={`Before and after comparison for ${activeCase.label}`}
            className="results-range-input"
          />
        </div>

        {/* 3 Case Tabs with Bottom Metrics */}
        <div className="results-cases-grid" role="tablist">
          {RESULTS_CASES.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`results-case-tab ${isActive ? 'is-active' : ''}`}
                onClick={() => handleSelectCase(idx)}
              >
                <span className="results-case-label">{item.label}</span>
                <span className="results-case-meta">{item.meta}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
