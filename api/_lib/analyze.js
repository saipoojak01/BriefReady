// analyze.js — the analysis pipeline. Each step lives in its own module:
//
//   text.js → unclear.js → confirmed.js → missing.js → decisions.js
//                                   → brief.js / checklist.js / questions.js

import { splitUnits } from './text.js';
import { findUnclear } from './unclear.js';
import { extractConfirmed } from './confirmed.js';
import { detectProjectType, findMissing } from './missing.js';
import { buildDecisions } from './decisions.js';
import { buildBrief } from './brief.js';
import { buildChecklist } from './checklist.js';
import { buildQuestions } from './questions.js';

export function analyzeRequest(text) {
  const units = splitUnits(text);
  const unclear = findUnclear(units);
  const confirmed = extractConfirmed(units);
  const projectType = detectProjectType(text);
  const missing = findMissing(text, projectType, unclear);
  const decisions = buildDecisions(unclear, missing);

  return {
    meta: {
      engine: 'rule-based',
      projectType,
      characters: text.length,
      words: (text.match(/\S+/g) || []).length,
      note: 'Rule-based keyword analysis. No AI model is used.',
    },
    confirmed,
    unclear,
    missing,
    decisions,
    brief: buildBrief(confirmed, decisions),
    checklist: buildChecklist(confirmed),
    questions: buildQuestions(unclear, missing),
  };
}
