// Turn the on-screen (possibly edited) data into plain text for the Copy buttons.

export function briefToText(sections) {
  return (
    'PROJECT BRIEF\n\n' +
    sections.map((s) => `${s.number}. ${s.title}\n${(s.text || '').trim() || 'To be confirmed'}`).join('\n\n')
  );
}

export function checklistToText(items) {
  return 'DELIVERABLES CHECKLIST\n\n' + items.map((i) => `[${i.done ? 'x' : ' '}] ${i.text}`).join('\n');
}

const GROUPS = [
  ['high', 'High Priority – Must clarify before starting'],
  ['medium', 'Medium Priority – Important for planning'],
  ['low', 'Low Priority – Additional details'],
];

export function questionsToText(questions) {
  const blocks = GROUPS.filter(([key]) => questions[key].length).map(
    ([key, title]) => `${title}\n${questions[key].map((q, i) => `${i + 1}. ${q.question}`).join('\n')}`
  );
  return 'Questions to clarify the project\n\n' + blocks.join('\n\n');
}
