import { getStarted } from '../utils/navigation.js';

const FEATURES = [
  { icon: '✔', title: 'Confirmed requirements', text: 'Everything the client explicitly stated, with their exact words shown as evidence.' },
  { icon: '?', title: 'Unclear wording', text: 'Flags vague phrases such as “modern” or “ASAP” and explains why they need clarification.' },
  { icon: '!', title: 'Missing information', text: 'Lists important details the request never mentions, like budget, deadline or audience.' },
  { icon: '✎', title: 'Editable project brief', text: 'A nine-section brief built from confirmed facts only. Anything else says “To be confirmed”.' },
  { icon: '☑', title: 'Deliverables checklist', text: 'A checklist of confirmed deliverables and features that you can edit and tick off.' },
  { icon: '✉', title: 'Prioritised client questions', text: 'High, medium and low priority questions, ready to copy into an email or chat.' },
];

const STEPS = [
  { n: 1, title: 'Paste the request', text: 'Copy the client’s email or message into the text box and click “Analyze Requirements”.' },
  { n: 2, title: 'Review the analysis', text: 'See what is confirmed, unclear and missing, plus the decisions the client still has to make.' },
  { n: 3, title: 'Edit, copy and send', text: 'Edit the brief and checklist, then copy them and the client questions with one click.' },
];

export default function InfoSections() {
  return (
    <>
      <section id="features" className="info-section" aria-labelledby="features-title">
        <div className="section-head">
          <h2 id="features-title">Features</h2>
          <p className="muted">Everything you need to turn a vague request into a clear starting point.</p>
        </div>
        <div className="feature-grid">
          {FEATURES.map((f) => (
            <article key={f.title} className="card feature-card">
              <span className="feature-icon" aria-hidden="true">{f.icon}</span>
              <h3>{f.title}</h3>
              <p className="muted">{f.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="info-section" aria-labelledby="how-title">
        <div className="section-head">
          <h2 id="how-title">How It Works</h2>
          <p className="muted">Three simple steps, no account needed.</p>
        </div>
        <ol className="steps">
          {STEPS.map((s) => (
            <li key={s.n} className="card step-card">
              <span className="step-num" aria-hidden="true">{s.n}</span>
              <h3>{s.title}</h3>
              <p className="muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="about" className="info-section" aria-labelledby="about-title">
        <div className="card about-card">
          <div className="about-text">
            <h2 id="about-title">About BriefReady</h2>
            <p className="muted">
              Freelancers and small teams often receive requests like “make it modern and simple, and finish it ASAP”. These leave pages,
              features, deadlines and responsibilities undefined, which leads to misunderstandings and rework.
            </p>
            <p className="muted">
              BriefReady helps you spot those gaps before work starts. It uses transparent keyword and pattern rules — not an AI model — so
              results can miss nuance and should always be reviewed. Your text is analysed when you click analyse and is not stored.
            </p>
          </div>
          <button className="btn primary about-cta" type="button" onClick={getStarted}>Get Started</button>
        </div>
      </section>
    </>
  );
}
