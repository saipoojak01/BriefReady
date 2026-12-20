import CopyButton from './CopyButton.jsx';
import { questionsToText } from '../utils/format.js';

const GROUPS = [
  ['high', 'High Priority', 'Must clarify before starting'],
  ['medium', 'Medium Priority', 'Important for planning'],
  ['low', 'Low Priority', 'Additional details'],
];

export default function Questions({ questions }) {
  const total = questions.high.length + questions.medium.length + questions.low.length;
  return (
    <section className="card panel">
      <div className="panel-head">
        <h2>Questions for the client</h2>
        <CopyButton getText={() => questionsToText(questions)} label="Copy questions" disabled={total === 0} />
      </div>
      <p className="muted small">Ready to paste into an email or chat.</p>
      {total === 0 && <p className="empty">No questions were generated.</p>}
      {GROUPS.map(([key, title, sub]) =>
        questions[key].length ? (
          <div key={key} className="q-group">
            <h3><span className={`dot prio-${key}`} /> {title} <span className="muted small">– {sub}</span></h3>
            <ol className="q-list">
              {questions[key].map((q) => (
                <li key={q.id}>{q.question}</li>
              ))}
            </ol>
          </div>
        ) : null
      )}
    </section>
  );
}
