// decisions.js — turns unclear wording and important gaps into decisions the client must make.

export function buildDecisions(unclear, missing) {
  const decisions = [];
  for (const u of unclear) {
    decisions.push({ topic: `What “${u.phrase}” means`, clarify: u.reason, provide: u.provide, source: 'unclear' });
  }
  for (const m of missing) {
    if (m.priority === 'low') continue; // low-priority gaps stay in the Missing list and questions only
    decisions.push({ topic: m.label, clarify: m.why, provide: m.provide, source: 'missing' });
  }
  return decisions.map((d, i) => ({ id: `d${i + 1}`, ...d }));
}
