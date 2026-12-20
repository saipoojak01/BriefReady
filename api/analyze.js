// /api/analyze — Vercel Serverless Function.
// Vercel turns every file in /api into an endpoint: this file becomes POST /api/analyze.
// Folders starting with "_" (like _lib) are NOT exposed as endpoints; they hold helper code.

import { analyzeRequest } from './_lib/analyze.js';

export const MAX_LENGTH = 10000;
export const MIN_WORDS = 3;

const fail = (res, status, code, message) => res.status(status).json({ ok: false, error: { code, message } });

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(204).end();
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return fail(res, 405, 'METHOD_NOT_ALLOWED', 'Use POST with a JSON body: { "text": "..." }.');
  }

  try {
    // Vercel parses JSON bodies automatically; handle raw strings/buffers defensively.
    let body = req.body;
    if (Buffer.isBuffer(body)) body = body.toString('utf8');
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body);
      } catch {
        return fail(res, 400, 'INVALID_JSON', 'The request body is not valid JSON.');
      }
    }
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return fail(res, 400, 'INVALID_INPUT', 'Send a JSON object like { "text": "..." }.');
    }
    if (typeof body.text !== 'string') {
      return fail(res, 400, 'INVALID_INPUT', 'The "text" field must be a string.');
    }

    const text = body.text.trim();
    if (!text) return fail(res, 400, 'EMPTY_INPUT', 'Please paste a client request to analyse.');
    if (text.length > MAX_LENGTH) {
      return fail(res, 413, 'INPUT_TOO_LONG', `The request is too long. The maximum is ${MAX_LENGTH} characters.`);
    }
    if ((text.match(/\S+/g) || []).length < MIN_WORDS) {
      return fail(res, 422, 'INPUT_TOO_SHORT', `Please provide at least ${MIN_WORDS} words so there is something to analyse.`);
    }

    return res.status(200).json({ ok: true, analysis: analyzeRequest(text) });
  } catch (err) {
    // Log details on the server only; never send stack traces to the browser.
    console.error('analyze failed:', err && err.message);
    return fail(res, 500, 'INTERNAL_ERROR', 'Something went wrong while analysing the request. Please try again.');
  }
}
