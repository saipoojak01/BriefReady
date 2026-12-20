import { useState } from 'react';
import CopyButton from './CopyButton.jsx';
import { briefToText } from '../utils/format.js';

export default function BriefEditor({ brief }) {
  // Each section's text is editable and stored in React state.
  const [sections, setSections] = useState(brief.sections);

  const update = (id, text) => setSections((prev) => prev.map((s) => (s.id === id ? { ...s, text } : s)));
  const reset = () => setSections(brief.sections);

  return (
    <section className="card panel">
      <div className="panel-head">
        <h2>Project brief</h2>
        <div className="btn-row">
          <button className="btn ghost small-btn" onClick={reset} type="button">Reset edits</button>
          <CopyButton getText={() => briefToText(sections)} label="Copy brief" />
        </div>
      </div>
      <p className="muted small">Built from confirmed information only. Unconfirmed parts say “To be confirmed”. Click any box to edit.</p>
      <div className="brief-grid">
        {sections.map((s) => (
          <div key={s.id} className="brief-section">
            <label htmlFor={`brief-${s.id}`} className="brief-title">{s.number}. {s.title}</label>
            <textarea
              id={`brief-${s.id}`}
              className={`textarea brief-text ${s.text.trim() === 'To be confirmed' ? 'tbc' : ''}`}
              rows={Math.min(8, Math.max(3, s.text.split('\n').length + 1))}
              value={s.text}
              onChange={(e) => update(s.id, e.target.value)}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
