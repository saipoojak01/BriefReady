import { NAV_LINKS, scrollToId, scrollToTop, getStarted } from '../utils/navigation.js';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a
            href="#top"
            className="brand"
            aria-label="BriefReady – back to top"
            onClick={(e) => {
              e.preventDefault();
              scrollToTop();
            }}
          >
            <span className="logo" aria-hidden="true">✓</span>
            <span className="brand-name">BriefReady</span>
          </a>
          <p className="footer-text">
            BriefReady turns unclear client project requests into clear, structured, editable project briefs — separating what is confirmed
            from what is unclear or missing, and never inventing requirements.
          </p>
        </div>

        <nav className="footer-col" aria-label="Footer">
          <h3>Navigate</h3>
          <ul>
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId(l.id);
                  }}
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#get-started"
                onClick={(e) => {
                  e.preventDefault();
                  getStarted();
                }}
              >
                Get Started
              </a>
            </li>
          </ul>
        </nav>

        <div className="footer-col">
          <h3>Good to know</h3>
          <ul className="footer-notes">
            <li>Rule-based analysis, no AI model</li>
            <li>Your text is analysed on request and not stored</li>
            <li>No sign-up or login needed</li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {year} BriefReady. All rights reserved.</span>
        <span>Built as a hackathon MVP.</span>
      </div>
    </footer>
  );
}
