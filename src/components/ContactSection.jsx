import { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import SectionBar from './SectionBar.jsx';
import { CLINIC_INFO } from '../data/clinicData.js';
import './ContactSection.css';

const INTERESTS = [
  'Spine & back',
  'Sports rehab',
  'Posture scan',
  'Dry needling',
  'Acute pain',
  'Something else',
];

const CALL_TIMES = ['Morning', 'Afternoon', 'Evening'];

export default function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedInterests, setSelectedInterests] = useState(['Spine & back']);
  const [callTime, setCallTime] = useState('Morning');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const toggleInterest = (item) => {
    setSelectedInterests((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !consent) return;
    setSubmitted(true);
  };

  return (
    <section className="section contact-section" id="appointment">
      <div className="container">
        <SectionBar label="Contact" number="11" />

        <h2 className="editorial-heading">
          <span className="line-sans">Let&apos;s talk about</span>
          <span className="line-serif">your movement.</span>
        </h2>

        <div className="contact-grid">
          {/* Left Front Desk Card */}
          <div className="contact-desk-card">
            <div className="contact-online-pill">
              <span className="online-dot" />
              <span>Front desk online now</span>
            </div>

            <div className="contact-rows">
              <a href={CLINIC_INFO.phoneHref} className="contact-row">
                <div>
                  <span className="contact-row-label">Call</span>
                  <strong className="contact-row-value tnum">
                    {CLINIC_INFO.phoneDisplay}
                  </strong>
                </div>
                <span className="circle-arrow circle-arrow--light">
                  <ArrowUpRight size={16} />
                </span>
              </a>

              <a href={`mailto:${CLINIC_INFO.email}`} className="contact-row">
                <div>
                  <span className="contact-row-label">Email</span>
                  <strong className="contact-row-value">
                    {CLINIC_INFO.email}
                  </strong>
                </div>
                <span className="circle-arrow circle-arrow--light">
                  <ArrowUpRight size={16} />
                </span>
              </a>

              <a
                href={CLINIC_INFO.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="contact-row"
              >
                <div>
                  <span className="contact-row-label">WhatsApp</span>
                  <strong className="contact-row-value">Chat with us</strong>
                </div>
                <span className="circle-arrow circle-arrow--light">
                  <ArrowUpRight size={16} />
                </span>
              </a>
            </div>

            <div className="contact-hours-box">
              <span className="contact-hours-eyebrow">OPENING HOURS</span>
              <p>Mon – Fri · 8:00 – 19:00</p>
              <p>Sat · 9:00 – 15:00 · Sun closed</p>
            </div>
          </div>

          {/* Right Callback Form Card */}
          <div className="contact-form-card">
            <div className="contact-form-header">
              <h3>Request a call back</h3>
              <span>Takes less than a minute</span>
            </div>

            {submitted ? (
              <div className="contact-success-box">
                <CheckCircle2 size={36} color="var(--green-dot)" />
                <h4>Request received, {name}</h4>
                <p>
                  Our front desk will call you at <strong>{phone}</strong>{' '}
                  during your preferred {callTime.toLowerCase()} window.
                </p>
                <button
                  type="button"
                  className="btn-pill-outline"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setPhone('');
                    setEmail('');
                    setMessage('');
                    setConsent(false);
                  }}
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row-2">
                  <label className="form-field" htmlFor="contact-name">
                    <span>Full name*</span>
                    <input
                      id="contact-name"
                      name="fullName"
                      type="text"
                      required
                      placeholder="Erjona Krasniqi"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </label>
                  <label className="form-field" htmlFor="contact-phone">
                    <span>Phone*</span>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="+355 4 222 0123"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </label>
                </div>

                <label className="form-field" htmlFor="contact-email">
                  <span>Email</span>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="you@daraphysio.al"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </label>

                <div className="form-group">
                  <span className="form-group-label">I&apos;m interested in</span>
                  <div className="form-chips">
                    {INTERESTS.map((item) => {
                      const active = selectedInterests.includes(item);
                      return (
                        <label
                          key={item}
                          className={`form-chip ${active ? 'is-active' : ''}`}
                        >
                          <input
                            type="checkbox"
                            checked={active}
                            onChange={() => toggleInterest(item)}
                          />
                          <span>{item}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className="form-group">
                  <span className="form-group-label">Best time to call</span>
                  <div className="form-chips">
                    {CALL_TIMES.map((time) => {
                      const active = callTime === time;
                      return (
                        <label
                          key={time}
                          className={`form-chip ${active ? 'is-active' : ''}`}
                        >
                          <input
                            type="radio"
                            name="callTime"
                            checked={active}
                            onChange={() => setCallTime(time)}
                          />
                          <span>{time}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <label className="form-field" htmlFor="contact-message">
                  <span>Message (optional)</span>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    placeholder="Anything we should know before we call?"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </label>

                <label className="form-consent" htmlFor="contact-consent">
                  <input
                    id="contact-consent"
                    name="consent"
                    type="checkbox"
                    required
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                  />
                  <span>I agree to be contacted about my enquiry.</span>
                </label>

                <button type="submit" className="btn-primary-box form-submit-btn">
                  <span>Send message</span>
                  <span className="arrow-box">
                    <ArrowUpRight size={18} />
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
