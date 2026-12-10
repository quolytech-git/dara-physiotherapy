import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import SectionBar from './SectionBar.jsx';
import { CLINIC_HOURS, CLINIC_INFO } from '../data/clinicData.js';
import './LocationSection.css';

function getTodayStatus() {
  const now = new Date();
  const dayNames = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ];
  const todayName = dayNames[now.getDay()];
  const hour = now.getHours();
  let isOpen = false;
  if (now.getDay() >= 1 && now.getDay() <= 5) {
    isOpen = hour >= 8 && hour < 19;
  } else if (now.getDay() === 6) {
    isOpen = hour >= 9 && hour < 15;
  }
  return { todayName, isOpen };
}

export default function LocationSection() {
  const { todayName, isOpen } = getTodayStatus();

  return (
    <section className="section location-section" id="location">
      <div className="container">
        <SectionBar label="Location & hours" number="12" />

        <div className="location-grid">
          {/* Left Info & Live Hours */}
          <div className="location-left">
            <h2 className="editorial-heading">
              <span className="line-sans">{CLINIC_INFO.addressLine1},</span>
              <span className="line-serif">{CLINIC_INFO.addressLine2}</span>
            </h2>

            <div className="location-highlights">
              <div className="location-hl-item">
                <span className="hl-eyebrow">PARKING</span>
                <span className="hl-value">Free, on site</span>
              </div>
              <div className="location-hl-item">
                <span className="hl-eyebrow">ACCESS</span>
                <span className="hl-value">Step-free ground floor</span>
              </div>
              <div className="location-hl-item">
                <span className="hl-eyebrow">TRANSIT</span>
                <span className="hl-value">3 min from Liqeni Artificial</span>
              </div>
            </div>

            <div className="location-actions">
              <a
                href={CLINIC_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary-box"
              >
                <span>Get directions</span>
                <span className="arrow-box">
                  <ArrowUpRight size={18} />
                </span>
              </a>
              <a href={CLINIC_INFO.phoneHref} className="btn-pill-outline">
                <Phone size={15} />
                <span>{CLINIC_INFO.phoneDisplay}</span>
              </a>
            </div>

            <div className="location-hours-card">
              <div className="hours-status-bar">
                <span
                  className={`hours-dot ${isOpen ? 'is-open' : 'is-closed'}`}
                />
                <span>
                  {isOpen
                    ? 'Open now · see hours below'
                    : 'Closed now · see hours below'}
                </span>
              </div>

              <div className="hours-table">
                {CLINIC_HOURS.map((row) => {
                  const isToday = row.day === todayName;
                  return (
                    <div
                      key={row.day}
                      className={`hours-row ${isToday ? 'is-today' : ''}`}
                    >
                      <span className="hours-day">
                        {row.day}
                        {isToday && <span className="today-tag">Today</span>}
                      </span>
                      <span className="hours-time tnum">{row.hours}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Embedded Map with Floating Overlay */}
          <div className="location-map-card">
            <iframe
              title="Dara Physiotherapy Tirana Map"
              className="location-map-iframe"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.openstreetmap.org/export/embed.html?bbox=19.805%2C41.315%2C19.835%2C41.335&layer=mapnik&marker=41.3235%2C19.8185"
            />

            <div className="location-map-overlay">
              <div className="map-overlay-info">
                <span className="map-pin-badge">
                  <MapPin size={16} />
                </span>
                <div>
                  <strong>{CLINIC_INFO.name}</strong>
                  <span>
                    {CLINIC_INFO.addressLine1}, {CLINIC_INFO.addressLine2}
                  </span>
                </div>
              </div>
              <a
                href={CLINIC_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="map-open-link"
              >
                <span>Open in Maps</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
