// brief.js — builds the project brief from CONFIRMED items only.
// Anything without confirmed content is shown as "To be confirmed".

export const TBC = 'To be confirmed';

const withNote = (item) =>
  item.vagueTerms?.length
    ? `${item.text} (contains unclear wording: ${item.vagueTerms.map((v) => `“${v}”`).join(', ')})`
    : item.text;

export function buildBrief(confirmed, decisions) {
  const by = (...cats) => confirmed.filter((c) => cats.includes(c.category));
  const lines = (items) => items.map(withNote);

  // Overview = the client's own deliverable wording, quoted (never paraphrased)
  const overview = by('deliverable', 'requirement')
    .slice(0, 2)
    .map((c) => `Client request: “${c.evidence}”`);

  const sections = [
    { id: 'overview', title: 'Project Overview', items: overview },
    { id: 'objectives', title: 'Project Objectives', items: lines(by('objective')) },
    { id: 'deliverables', title: 'Confirmed Deliverables', items: lines(by('deliverable')) },
    { id: 'features', title: 'Required Features', items: lines(by('feature', 'requirement')) },
    { id: 'constraints', title: 'Constraints', items: lines(by('constraint', 'budget')) },
    { id: 'timeline', title: 'Timeline and Deadlines', items: lines(by('deadline')) },
    { id: 'responsibilities', title: 'Responsibilities', items: lines(by('responsibility')) },
    { id: 'acceptance', title: 'Acceptance Criteria', items: lines(by('acceptance')) },
    { id: 'pending', title: 'Pending Decisions', items: decisions.map((d) => d.topic) },
  ];

  return {
    sections: sections.map((s, i) => ({
      ...s,
      number: i + 1,
      text: s.items.length ? s.items.map((x) => `- ${x}`).join('\n') : TBC,
    })),
  };
}
