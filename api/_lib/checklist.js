// checklist.js — deliverables checklist built ONLY from confirmed deliverables/features.

export const EMPTY_MESSAGE =
  'No deliverables were explicitly stated in the request, so no checklist items were created. Clarify the deliverables with the client first (see the High Priority questions).';

export function buildChecklist(confirmed) {
  const items = confirmed
    .filter((c) => c.category === 'deliverable' || c.category === 'feature')
    .map((c, i) => ({ id: `k${i + 1}`, text: c.text, done: false, source: c.category }));
  return { items, message: items.length ? '' : EMPTY_MESSAGE };
}
