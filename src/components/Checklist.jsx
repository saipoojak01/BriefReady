import { useState } from 'react';
import CopyButton from './CopyButton.jsx';
import { checklistToText } from '../utils/format.js';

export default function Checklist({ checklist }) {
  const [items, setItems] = useState(checklist.items);
  const done = items.filter((i) => i.done).length;

  const patch = (id, change) => setItems((prev) => prev.map((i) => (i.id === id ? { ...i, ...change } : i)));
  const remove = (id) => setItems((prev) => prev.filter((i) => i.id !== id));

  return (
    <section className="card panel">
      <div className="panel-head">
        <h2>Deliverables checklist</h2>
        <CopyButton getText={() => checklistToText(items)} label="Copy checklist" disabled={items.length === 0} />
      </div>
      <p className="muted small">Created from confirmed deliverables and features only. Edit the text, tick items off, or remove items.</p>

      {checklist.items.length === 0 ? (
        <p className="empty">{checklist.message}</p>
      ) : (
        <>
          <div className="progress" aria-label={`${done} of ${items.length} completed`}>
            <div className="progress-bar" style={{ width: items.length ? `${(done / items.length) * 100}%` : '0%' }} />
          </div>
          <p className="small muted">{done} of {items.length} completed</p>
          {items.length === 0 && <p className="empty">All items were removed. Use “Clear &amp; start new” or re-analyse to rebuild the list.</p>}
          <ul className="plain-list">
            {items.map((i) => (
              <li key={i.id} className={`check-row ${i.done ? 'is-done' : ''}`}>
                <input type="checkbox" checked={i.done} onChange={(e) => patch(i.id, { done: e.target.checked })} aria-label={`Mark “${i.text}” as completed`} />
                <input type="text" className="check-text" value={i.text} onChange={(e) => patch(i.id, { text: e.target.value })} aria-label="Checklist item text" />
                <button className="icon-btn" onClick={() => remove(i.id)} aria-label={`Remove “${i.text}”`} type="button">✕</button>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
