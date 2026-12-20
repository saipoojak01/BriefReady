const CATEGORY_LABELS = {
  deliverable: 'Deliverable',
  feature: 'Feature',
  constraint: 'Constraint',
  budget: 'Budget',
  deadline: 'Deadline',
  responsibility: 'Responsibility',
  acceptance: 'Acceptance',
  objective: 'Objective',
  requirement: 'Requirement',
};
const PRIORITY_LABELS = { high: 'High', medium: 'Medium', low: 'Low' };

function Panel({ tone, title, count, intro, children }) {
  return (
    <section className={`card panel tone-${tone}`}>
      <div className="panel-head">
        <h2>{title}</h2>
        <span className="count">{count}</span>
      </div>
      <p className="muted small">{intro}</p>
      {children}
    </section>
  );
}

export function Confirmed({ items }) {
  return (
    <Panel tone="green" title="Confirmed" count={items.length} intro="Explicitly stated by the client. The exact words are shown as evidence.">
      {items.length === 0 ? (
        <p className="empty">Nothing in the request could be confirmed as a concrete requirement.</p>
      ) : (
        <ul className="plain-list">
          {items.map((c) => (
            <li key={c.id} className="entry">
              <span className="badge">{CATEGORY_LABELS[c.category] || c.category}</span>
              <div className="entry-main">
                <div className="entry-title">{c.text}</div>
                <blockquote className="evidence">
                  <span className="evidence-label">Client wrote: </span>“{c.evidence}”
                </blockquote>
                {c.vagueTerms?.length > 0 && (
                  <div className="warn small">Contains unclear wording: {c.vagueTerms.map((v) => `“${v}”`).join(', ')}</div>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}

export function Unclear({ items }) {
  return (
    <Panel tone="amber" title="Unclear" count={items.length} intro="Vague wording that needs clarification before work can be estimated.">
      {items.length === 0 ? (
        <p className="empty">No vague wording was detected by the rules.</p>
      ) : (
        <ul className="plain-list">
          {items.map((u) => (
            <li key={u.id} className="entry">
              <span className={`badge prio-${u.priority}`}>{PRIORITY_LABELS[u.priority]}</span>
              <div className="entry-main">
                <div className="entry-title">“{u.phrase}”</div>
                <div className="small">{u.reason}</div>
                <blockquote className="evidence"><span className="evidence-label">In: </span>“{u.context}”</blockquote>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}

export function Missing({ items }) {
  return (
    <Panel tone="red" title="Missing" count={items.length} intro="Important information the client did not provide. None of this was in the request.">
      {items.length === 0 ? (
        <p className="empty">All the topics the rules check for were mentioned. Still review the request manually.</p>
      ) : (
        <ul className="plain-list">
          {items.map((m) => (
            <li key={m.id} className="entry">
              <span className={`badge prio-${m.priority}`}>{PRIORITY_LABELS[m.priority]}</span>
              <div className="entry-main">
                <div className="entry-title">{m.label}</div>
                <div className="small">{m.why}</div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
