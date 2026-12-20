// confirmed.js — extracts requirements the client EXPLICITLY wrote.
//
// Rules that keep this honest:
//  * every item stores `evidence`, an exact substring of the original request;
//  * a sentence made only of vague words ("Make it simple") is NOT confirmed;
//  * dates/amounts are only taken from text that really contains them.

import { contentWords, capitalize } from './text.js';
import { vagueMatchesIn } from './unclear.js';
import {
  DATE_RE_G, AMOUNT_RE_G, RESP_RE, ACC_RE, OBJ_RE, CONS_RE,
  DELIV_RE, DELIV_NOUN_RE, DELIV_TAIL_RE, FEAT_RE, FEATURE_CUE, LIST_CUE_RE, REQ_CUE,
} from './patterns.js';

const SPLIT_RE = /\s*,\s*(?:and\s+|or\s+)?|\s*;\s*|\s+(?:and|&|plus|as well as)\s+/i;

/** Split "login, cart and payments" into items; returns null if it is not a clean list. */
function splitItems(tail, mustMatch) {
  const items = tail
    .replace(/[.!?]+$/, '')
    .split(SPLIT_RE)
    .map((s) => s.trim())
    .filter(Boolean);
  if (items.length < 2) return null;
  if (!items.every((i) => i.length <= 60 && i.split(/\s+/).length <= 7)) return null;
  if (mustMatch && !items.every((i) => mustMatch.test(i))) return null;
  return items;
}

/** Try each list cue in the sentence; the first one that gives a clean list wins. */
function featureList(unit) {
  for (const m of unit.matchAll(LIST_CUE_RE)) {
    const items = splitItems(unit.slice(m.index + m[0].length));
    if (items) return items;
  }
  return null;
}

function deliverableList(unit) {
  const m = unit.match(DELIV_TAIL_RE);
  return m ? splitItems(m[1], DELIV_NOUN_RE) : null;
}

export function extractConfirmed(units) {
  const items = [];
  const seen = new Set();
  let n = 0;

  const push = (category, text, evidence, vagueTerms = []) => {
    const key = `${category}|${text.toLowerCase()}`;
    if (seen.has(key)) return;
    seen.add(key);
    items.push({ id: `c${++n}`, category, text, evidence, vagueTerms });
  };

  for (const unit of units) {
    const vague = vagueMatchesIn(unit).map((m) => m.phrase);
    const clean = unit.replace(/[.!?]+$/, '').trim();
    const meaningful = contentWords(unit, vague).length;

    // 1. Concrete dates / deadlines
    const dates = new Set([...unit.matchAll(DATE_RE_G)].map((m) => m[0].trim()));
    for (const d of dates) push('deadline', `Date / deadline: ${d}`, unit);

    // 2. Money amounts
    const amounts = new Set([...unit.matchAll(AMOUNT_RE_G)].map((m) => m[0].trim()));
    for (const a of amounts) push('budget', `Budget / amount: ${a}`, unit);

    if (meaningful < 1) continue; // nothing concrete left once vague words are removed

    let matched = false;

    if (RESP_RE.test(unit)) { push('responsibility', clean, unit, vague); matched = true; }
    if (ACC_RE.test(unit)) { push('acceptance', clean, unit, vague); matched = true; }
    if (OBJ_RE.test(unit)) { push('objective', clean, unit, vague); matched = true; }
    if (CONS_RE.test(unit)) { push('constraint', clean, unit, vague); matched = true; }

    if (DELIV_RE.test(unit)) {
      const list = deliverableList(unit);
      if (list) list.forEach((i) => push('deliverable', capitalize(i), i, vagueMatchesIn(i).map((v) => v.phrase)));
      else push('deliverable', clean, unit, vague);
      matched = true;
    }

    if (FEAT_RE.test(unit) && FEATURE_CUE.test(unit)) {
      const list = featureList(unit);
      if (list) list.forEach((i) => push('feature', capitalize(i), i, vagueMatchesIn(i).map((v) => v.phrase)));
      else push('feature', clean, unit, vague);
      matched = true;
    }

    // 3. Generic explicit requirement ("The site must support Tamil") — needs real content words
    if (!matched && REQ_CUE.test(unit) && meaningful >= 2) {
      push('requirement', clean, unit, vague);
    }
  }
  return items;
}
