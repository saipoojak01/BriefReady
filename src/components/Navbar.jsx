import { useEffect, useState } from 'react';
import { NAV_LINKS, scrollToId, scrollToTop, getStarted } from '../utils/navigation.js';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // Close the mobile menu with Escape or when the window grows to desktop width
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth > 820 && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header className="header">
      <div className="container header-inner">
        <a
          href="#top"
          className="brand"
          aria-label="BriefReady – back to top"
          onClick={(e) => {
            e.preventDefault();
            setOpen(false);
            scrollToTop();
          }}
        >
          <span className="logo" aria-hidden="true">✓</span>
          <span className="brand-name">BriefReady</span>
        </a>

        <button
          className="nav-toggle"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span className={`burger ${open ? 'is-open' : ''}`} aria-hidden="true" />
        </button>

        <nav id="primary-nav" className={`nav ${open ? 'is-open' : ''}`} aria-label="Primary">
          <ul className="nav-list">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className="nav-link" onClick={(e) => go(e, l.id)}>{l.label}</a>
              </li>
            ))}
          </ul>
          <button
            className="btn primary nav-cta"
            type="button"
            onClick={() => {
              setOpen(false);
              getStarted();
            }}
          >
            Get Started
          </button>
        </nav>
      </div>
    </header>
  );
}
