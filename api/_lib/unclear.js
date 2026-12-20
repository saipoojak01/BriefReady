// unclear.js — finds vague or ambiguous wording in the request.
//
// Each rule has: a regex of vague phrases, why it is a problem, the question to
// ask the client, what the client should provide, and a priority.

const rule = (pattern, reason, question, provide, priority = 'medium') => ({
  re: new RegExp(`\\b(?:${pattern})\\b`, 'gi'),
  reason,
  question,
  provide,
  priority,
});

export const VAGUE_RULES = [
  rule(
    'as soon as possible|asap|urgent(?:ly)?|immediately|right away|quick(?:ly)?|fast turnaround|quick turnaround|soon',
    'Timing words without a date cannot be planned, priced or measured.',
    'You said “{phrase}”. What exact date (and time zone, if relevant) must this be delivered by, and is anything flexible?',
    'A calendar date for the final delivery, plus any milestone dates.',
    'high'
  ),
  rule(
    'all (?:the )?necessary features|all (?:the )?required features|all (?:the )?usual features|all features|everything (?:needed|necessary)|whatever is needed|anything else needed|full[- ]featured',
    'Open-ended scope: nobody can tell which features are included.',
    'You mentioned “{phrase}”. Which specific features or pages must be included in the first version?',
    'A concrete list of features/pages, ideally split into must-have and nice-to-have.',
    'high'
  ),
  rule(
    'etc|and so on|and more|and other stuff|things like that|stuff',
    'An open-ended list hides requirements that were never written down.',
    'Your request includes “{phrase}”. Can you list every item that is actually required?',
    'The complete list of items instead of an open-ended list.',
    'high'
  ),
  rule(
    'modern|contemporary|trendy|latest|cutting[- ]edge|state[- ]of[- ]the[- ]art',
    'Style words mean different things to different people.',
    'What does “{phrase}” mean to you? Can you share 2–3 websites or apps you like as examples?',
    'Reference sites/apps or a style guide.'
  ),
  rule(
    'simple|minimal(?:ist)?|clean|basic',
    'It is not clear how much functionality or visual detail “{phrase}” allows.',
    'What should “{phrase}” look like in practice — for example, how many screens or steps, and which features should be left out?',
    'Maximum number of pages/steps and features that are explicitly out of scope.'
  ),
  rule(
    'user[- ]friendly|easy to use|easy-to-use|intuitive|easy to navigate|seamless',
    'Usability is subjective unless it is tied to users and tasks.',
    'Who will use it, and which main tasks must they be able to do easily (for “{phrase}”)? Is there any usability target?',
    'The main user tasks and, if possible, a measurable target (e.g. “checkout in 3 clicks”).'
  ),
  rule(
    'professional|high[- ]quality|premium|polished|top[- ]notch|world[- ]class|best(?! regards| wishes)',
    'Quality words have no agreed standard.',
    'What does “{phrase}” mean for your business? Are there brand guidelines or competitors we should match?',
    'Brand guidelines, competitor examples or a quality checklist.'
  ),
  rule(
    'beautiful|attractive|nice(?! to)|good[- ]looking|eye[- ]catching|stunning|catchy|creative|engaging|awesome|great(?! day| to| job)',
    'Visual taste is subjective.',
    'Can you share examples or a mood board that show what “{phrase}” means to you?',
    'Examples, colours, fonts or a mood board.'
  ),
  rule(
    'good(?! morning| afternoon| evening| day| luck)|better|improved?',
    'It is not clear what would make the result “{phrase}”.',
    'What does “{phrase}” mean here — what would make you say the result is done well?',
    'A description of the outcome you expect.'
  ),
  rule(
    'fast|high[- ]performance|performant|optimi[sz]ed|lightweight|speedy',
    'Performance has no target.',
    'What speed or performance target do you expect for “{phrase}” (for example, pages loading in under 3 seconds)?',
    'A measurable performance target.'
  ),
  rule(
    'scalable|robust|secure|reliable|flexible|stable',
    'The real requirement behind this word is unknown.',
    'What specific requirement is behind “{phrase}” (expected number of users, data to protect, compliance rules)?',
    'Expected users/traffic, data sensitivity and any compliance needs.'
  ),
  rule(
    'seo[- ]friendly',
    'SEO covers many different tasks.',
    'What does “{phrase}” need to cover (target keywords, meta tags, sitemap, page speed)?',
    'The SEO tasks you expect and target keywords.',
    'low'
  ),
  rule(
    'a few|several|a lot of|a bunch of|many',
    'The quantity is not a number.',
    'How many exactly does “{phrase}” mean?',
    'An exact number or a range.',
    'low'
  ),
];

/**
 * Find vague phrases in ONE unit. Returns [{ phrase, rule }].
 * If one match sits inside a longer match (e.g. "fast" inside "fast turnaround"),
 * only the longer one is kept.
 */
export function vagueMatchesIn(unit) {
  const found = [];
  for (const r of VAGUE_RULES) {
    for (const m of unit.matchAll(r.re)) {
      found.push({ phrase: m[0], start: m.index, end: m.index + m[0].length, rule: r });
    }
  }
  return found
    .filter((a) => !found.some((b) => b !== a && b.start <= a.start && b.end >= a.end && b.end - b.start > a.end - a.start))
    .sort((a, b) => a.start - b.start);
}

/** Find all unclear phrases across the request (one entry per distinct phrase). */
export function findUnclear(units) {
  const items = [];
  const seen = new Set();
  let n = 0;
  for (const unit of units) {
    for (const m of vagueMatchesIn(unit)) {
      const key = m.phrase.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      items.push({
        id: `u${++n}`,
        phrase: m.phrase,
        context: unit,
        reason: m.rule.reason.replaceAll('{phrase}', m.phrase),
        question: m.rule.question.replaceAll('{phrase}', m.phrase),
        provide: m.rule.provide,
        priority: m.rule.priority,
      });
    }
  }
  return items;
}
