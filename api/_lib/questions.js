// questions.js — groups client questions into High / Medium / Low priority.

export function buildQuestions(unclear, missing) {
  const buckets = { high: [], medium: [], low: [] };
  const seen = new Set();
  let n = 0;
  const add = (priority, question, topic, reason) => {
    if (seen.has(question)) return;
    seen.add(question);
    buckets[priority].push({ id: `q${++n}`, question, topic, reason });
  };
  for (const u of unclear) add(u.priority, u.question, `Unclear: “${u.phrase}”`, u.reason);
  for (const m of missing) add(m.priority, m.question, m.label, m.why);
  return buckets;
}
