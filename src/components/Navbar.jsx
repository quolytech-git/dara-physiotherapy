import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

function SpineLogo() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <rect x="7" y="3" width="10" height="3.2" rx="1.6" fill="currentColor" />
      <rect x="6" y="7.8" width="12" height="3.2" rx="1.6" fill="currentColor" />
      <rect x="6.5" y="12.6" width="11" height="3.2" rx="1.6" fill="currentColor" />
      <rect x="8" y="17.4" width="8" height="3.2" rx="1.6" fill="currentColor" />
    </svg>
  );
}

const NAV_LINKS = [
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar({ onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (e, href) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
      setMenuOpen(false);
    }
  };

  return (
    <header className="navbar-wrapper">
      <nav className="navbar-pill" aria-label="Main navigation">
        <a
          href="/"
          className="navbar-brand"
          onClick={(e) => handleNavClick(e, '/')}
        >
          <span className="navbar-logo-badge">
            <SpineLogo />
          </span>
          <span className="navbar-brand-text">Dara Physio</span>
        </a>

        {/* Desktop expandable links */}
        <AnimatePresence initial={false}>
          {menuOpen && (
            <motion.div
              className="navbar-desktop-links"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 'auto', opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="navbar-desktop-links-inner">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="navbar-link"
                    onClick={(e) => handleNavClick(e, link.href)}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="navbar-actions">
          <button
            type="button"
            className="navbar-toggle-btn"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>

          <a
            href="/contact#appointment"
            className="navbar-cta-desktop"
            onClick={(e) => handleNavClick(e, '/contact#appointment')}
          >
            Book a visit
          </a>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="navbar-mobile-drawer"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="navbar-mobile-link"
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="/contact#appointment"
              className="navbar-mobile-cta"
              onClick={(e) => handleNavClick(e, '/contact#appointment')}
            >
              Book a visit
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
