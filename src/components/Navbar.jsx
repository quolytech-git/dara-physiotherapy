import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

function ToothLogo() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M7.5 3.5C5.2 3.5 3.5 5.4 3.5 8.1C3.5 11.4 5.1 13.7 5.8 16.9C6.2 18.8 6.8 20.5 8.1 20.5C9.3 20.5 9.8 18.7 10.4 16.8C10.8 15.5 11.3 14.8 12 14.8C12.7 14.8 13.2 15.5 13.6 16.8C14.2 18.7 14.7 20.5 15.9 20.5C17.2 20.5 17.8 18.8 18.2 16.9C18.9 13.7 20.5 11.4 20.5 8.1C20.5 5.4 18.8 3.5 16.5 3.5C14.8 3.5 13.6 4.4 12 4.4C10.4 4.4 9.2 3.5 7.5 3.5Z"
        fill="currentColor"
      />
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
            <ToothLogo />
          </span>
          <span className="navbar-brand-text">DentaCure</span>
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
