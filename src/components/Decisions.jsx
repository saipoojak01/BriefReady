export default function Decisions({ items }) {
  return (
    <section className="card panel">
      <div className="panel-head">
        <h2>Unresolved decisions</h2>
        <span className="count">{items.length}</span>
      </div>
      <p className="muted small">Decisions the client must confirm, and what information they should provide.</p>
      {items.length === 0 ? (
        <p className="empty">No unresolved decisions were detected.</p>
      ) : (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr><th>Topic</th><th>What needs clarification</th><th>Client should provide</th></tr>
            </thead>
            <tbody>
              {items.map((d) => (
                <tr key={d.id}>
                  <td data-label="Topic"><strong>{d.topic}</strong></td>
                  <td data-label="What needs clarification">{d.clarify}</td>
                  <td data-label="Client should provide">{d.provide}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
