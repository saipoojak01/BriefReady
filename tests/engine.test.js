import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeRequest } from '../api/_lib/analyze.js';
import { SAMPLES } from '../src/utils/samples.js';

const sample = (id) => SAMPLES.find((s) => s.id === id).text;
const phrases = (a) => a.unclear.map((u) => u.phrase.toLowerCase());
const missingIds = (a) => a.missing.map((m) => m.topicId);
const section = (a, id) => a.brief.sections.find((s) => s.id === id);

test('every confirmed item quotes the client exactly (no invented requirements)', () => {
  for (const s of SAMPLES) {
    const a = analyzeRequest(s.text);
    for (const c of a.confirmed) {
      assert.ok(s.text.includes(c.evidence), `[${s.id}] evidence not found in input: "${c.evidence}"`);
    }
  }
});

test('1. vague website request', () => {
  const a = analyzeRequest(sample('website'));
  assert.equal(a.meta.projectType, 'website');
  for (const p of ['modern', 'simple', 'user-friendly', 'all necessary features', 'asap']) {
    assert.ok(phrases(a).includes(p), `expected unclear phrase "${p}"`);
  }
  assert.ok(a.confirmed.some((c) => c.category === 'deliverable' && /website/i.test(c.evidence)));
  assert.ok(!a.confirmed.some((c) => c.category === 'deadline'), 'ASAP must not become a confirmed deadline');
  for (const id of ['budget', 'deadline', 'audience', 'scope', 'acceptance']) assert.ok(missingIds(a).includes(id), `missing ${id}`);
  assert.match(a.missing.find((m) => m.topicId === 'deadline').why, /ASAP/i);
  assert.equal(section(a, 'timeline').text, 'To be confirmed');
  assert.equal(section(a, 'constraints').text, 'To be confirmed');
  assert.ok(a.questions.high.length > 0);
});

test('2. e-commerce request', () => {
  const a = analyzeRequest(sample('ecommerce'));
  assert.equal(a.meta.projectType, 'ecommerce');
  assert.ok(a.confirmed.some((c) => c.category === 'budget' && c.text.includes('₹50,000')));
  assert.ok(a.confirmed.some((c) => c.category === 'deadline' && /15 March 2027/.test(c.text)));
  const features = a.confirmed.filter((c) => c.category === 'feature').map((c) => c.text.toLowerCase());
  for (const f of ['product catalog', 'shopping cart', 'razorpay payments', 'an admin panel']) assert.ok(features.includes(f), `feature "${f}"`);
  assert.ok(!missingIds(a).includes('budget'));
  assert.ok(!missingIds(a).includes('deadline'));
  assert.ok(!missingIds(a).includes('payments'));
  assert.ok(missingIds(a).includes('shipping'));
  assert.ok(a.checklist.items.length >= 4);
});

test('3. mobile app request', () => {
  const a = analyzeRequest(sample('mobile'));
  assert.equal(a.meta.projectType, 'mobile');
  assert.ok(phrases(a).includes('clean'));
  assert.ok(a.confirmed.some((c) => c.category === 'responsibility' && /I will provide/.test(c.evidence)));
  const features = a.confirmed.filter((c) => c.category === 'feature').map((c) => c.text.toLowerCase());
  assert.deepEqual(features, ['sign up', 'browse restaurants', 'track orders']);
  assert.ok(!missingIds(a).includes('platforms'), 'Android and iOS were stated');
  assert.ok(missingIds(a).includes('budget'));
  assert.ok(missingIds(a).includes('deadline'));
});

test('4. incomplete request invents nothing', () => {
  const a = analyzeRequest(sample('incomplete'));
  assert.equal(a.meta.projectType, 'generic');
  assert.equal(a.confirmed.length, 0);
  assert.equal(a.checklist.items.length, 0);
  assert.match(a.checklist.message, /clarif/i);
  assert.ok(missingIds(a).includes('project_type'));
  assert.ok(phrases(a).includes('quick'));
  for (const id of ['overview', 'deliverables', 'features', 'timeline', 'acceptance']) {
    assert.equal(section(a, id).text, 'To be confirmed', `${id} should be TBC`);
  }
});

test('responses always have the full consistent shape', () => {
  const a = analyzeRequest('We need a landing page for our yoga studio with a contact form. Deadline is 2027-01-20.');
  for (const key of ['meta', 'confirmed', 'unclear', 'missing', 'decisions', 'brief', 'checklist', 'questions']) assert.ok(key in a, key);
  assert.equal(a.brief.sections.length, 9);
  assert.ok(a.confirmed.some((c) => c.category === 'deadline' && c.text.includes('2027-01-20')));
  assert.ok(!missingIds(a).includes('deadline'));
});

test('handles odd input without throwing', () => {
  for (const t of ['!!! ??? ...', 'a b c', '🙂 🙂 🙂', 'x'.repeat(5000), 'Build website\n\n\n- login\n- cart\n']) {
    assert.doesNotThrow(() => analyzeRequest(t));
  }
});
