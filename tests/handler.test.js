import test from 'node:test';
import assert from 'node:assert/strict';
import handler, { MAX_LENGTH } from '../api/analyze.js';

// Minimal stand-in for Vercel's req/res objects
function run(req) {
  return new Promise((resolve) => {
    const res = {
      statusCode: 200,
      headers: {},
      setHeader(k, v) { this.headers[k] = v; },
      status(c) { this.statusCode = c; return this; },
      json(o) { resolve({ status: this.statusCode, body: o, headers: this.headers }); },
      end() { resolve({ status: this.statusCode, body: null, headers: this.headers }); },
    };
    handler(req, res);
  });
}

const post = (body) => run({ method: 'POST', body });

test('GET is rejected with 405', async () => {
  const r = await run({ method: 'GET' });
  assert.equal(r.status, 405);
  assert.equal(r.headers.Allow, 'POST, OPTIONS');
  assert.equal(r.body.ok, false);
});

test('empty text → 400', async () => {
  const r = await post({ text: '   ' });
  assert.equal(r.status, 400);
  assert.equal(r.body.error.code, 'EMPTY_INPUT');
});

test('missing/non-string text → 400', async () => {
  assert.equal((await post({})).status, 400);
  assert.equal((await post({ text: 42 })).status, 400);
  assert.equal((await post(undefined)).status, 400);
  assert.equal((await post([1, 2])).status, 400);
});

test('invalid JSON string → 400', async () => {
  const r = await post('{not json');
  assert.equal(r.status, 400);
  assert.equal(r.body.error.code, 'INVALID_JSON');
});

test('too short → 422', async () => {
  assert.equal((await post({ text: 'hello' })).status, 422);
});

test('too long → 413', async () => {
  const r = await post({ text: 'word '.repeat(MAX_LENGTH) });
  assert.equal(r.status, 413);
});

test('valid request → 200 with analysis', async () => {
  const r = await post({ text: 'Build a modern website for my shop. Launch by 1 June 2027.' });
  assert.equal(r.status, 200);
  assert.equal(r.body.ok, true);
  assert.ok(r.body.analysis.confirmed.length > 0);
});

test('JSON string body is accepted', async () => {
  const r = await post(JSON.stringify({ text: 'We need an app for deliveries.' }));
  assert.equal(r.status, 200);
});
