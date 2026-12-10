import { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import SectionBar from './SectionBar.jsx';
import './ContactSection.css';

const INTERESTS = [
  'Check-up',
  'Whitening',
  'Implants',
  'Aligners',
  'Emergency',
  'Something else',
];

const CALL_TIMES = ['Morning', 'Afternoon', 'Evening'];

export default function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedInterests, setSelectedInterests] = useState(['Check-up']);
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
          <span className="line-serif">your smile.</span>
        </h2>

        <div className="contact-grid">
          {/* Left Front Desk Card */}
          <div className="contact-desk-card">
            <div className="contact-online-pill">
              <span className="online-dot" />
              <span>Front desk online now</span>
            </div>

            <div className="contact-rows">
              <a href="tel:+15550123456" className="contact-row">
                <div>
                  <span className="contact-row-label">Call</span>
                  <strong className="contact-row-value tnum">
                    (555) 012-3456
                  </strong>
                </div>
                <span className="circle-arrow circle-arrow--light">
                  <ArrowUpRight size={16} />
                </span>
              </a>

              <a href="mailto:hello@dentacure.com" className="contact-row">
                <div>
                  <span className="contact-row-label">Email</span>
                  <strong className="contact-row-value">
                    hello@dentacure.com
                  </strong>
                </div>
                <span className="circle-arrow circle-arrow--light">
                  <ArrowUpRight size={16} />
                </span>
              </a>

              <a
                href="https://wa.me/15550123456"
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
              <p>Mon – Fri · 8:00 – 18:00</p>
              <p>Sat · 9:00 – 14:00 · Sun closed</p>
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
                  <label className="form-field">
                    <span>Full name*</span>
                    <input
                      type="text"
                      required
                      placeholder="Aisha Mansoor"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </label>
                  <label className="form-field">
                    <span>Phone*</span>
                    <input
                      type="tel"
                      required
                      placeholder="(555) 012-3456"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </label>
                </div>

                <label className="form-field">
                  <span>Email</span>
                  <input
                    type="email"
                    placeholder="you@example.com"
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

                <label className="form-field">
                  <span>Message (optional)</span>
                  <textarea
                    rows={3}
                    placeholder="Anything we should know before we call?"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </label>

                <label className="form-consent">
                  <input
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
