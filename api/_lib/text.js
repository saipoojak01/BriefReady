// text.js — small text helpers shared by every analysis module.

/**
 * Split the raw request into "units": one sentence or one bullet point each.
 * Every unit is an EXACT substring of the original text (only bullet markers
 * and surrounding whitespace are trimmed). This is what lets us show the
 * client's exact words as evidence.
 */
export function splitUnits(text) {
  const units = [];
  for (const line of text.split(/\r?\n/)) {
    const parts = line.split(/(?<=[.!?])\s+(?=[A-Z0-9"'(\[])/);
    for (let part of parts) {
      part = part.replace(/^\s*(?:[-*•–]|\d+[.)])\s+/, '').trim();
      if (part.length > 1) units.push(part);
    }
  }
  return units;
}

export const STOPWORDS = new Set(
  `a an the it its this that these those i we you they he she is are be been to of and or for in on at by with as so my our your
their me us please need needs needed want wants must should shall would like have has had can could will make build create develop
also just very really all any some more than from into about looking there which who what when where how not no do does did but if
then get got add include including require required requirement requirements work thing things stuff something anything hi hello
dear thanks thank regards`.split(/\s+/)
);

/** Meaningful words left in a unit after removing stop-words and vague phrases. */
export function contentWords(unit, removals = []) {
  let s = unit;
  for (const r of removals) s = s.split(r).join(' ');
  return (s.toLowerCase().match(/[a-z0-9]+/g) || []).filter((w) => w.length > 1 && !STOPWORDS.has(w));
}

export function capitalize(s) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}
