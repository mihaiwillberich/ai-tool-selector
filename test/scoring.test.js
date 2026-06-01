/**
 * Minimal zero-dependency tests for the scoring engine.
 * Run: npm test
 */
import assert from 'node:assert/strict';
import { recommend, scoreProducts, QUESTIONS, PRODUCTS, encodeAnswers, decodeAnswers } from '../src/index.js';

let passed = 0;
function test(name, fn) {
  fn();
  passed++;
  console.log(`  ✓ ${name}`);
}

console.log('ai-tool-selector — scoring tests\n');

test('every product has a score for every question dimension', () => {
  const dims = new Set();
  for (const q of QUESTIONS) for (const o of q.options) for (const d of Object.keys(o.scores)) dims.add(d);
  for (const p of PRODUCTS) {
    for (const d of dims) {
      assert.ok(d in p.scores, `${p.slug} missing dimension "${d}"`);
    }
  }
});

test('recommend() returns best + top N sorted descending', () => {
  const { best, top } = recommend([0, 0, 0, 0, 0, 0]);
  assert.ok(best);
  assert.equal(top[0].slug, best.slug);
  for (let i = 1; i < top.length; i++) {
    assert.ok(top[i - 1].total >= top[i].total, 'results must be sorted descending');
  }
});

test('macOS + floating-bar + screen-aware + EU privacy ranks Jarvis #1', () => {
  // os=mac(0), workflow=pm(1), shape=floating bar(0), feature=screen-aware(0),
  // privacy=EU(0), budget=under $15(1)
  const { best } = recommend([0, 1, 0, 0, 0, 1]);
  assert.equal(best.slug, 'jarvis', `expected jarvis, got ${best.slug}`);
});

test('Linux + IDE + code ranks Cursor #1', () => {
  // os=linux(2), workflow=code(0), shape=in IDE(4), feature=memory(1),
  // privacy=doesnt matter(2), budget=under $15(1)
  const { best } = recommend([2, 0, 4, 1, 2, 1]);
  assert.equal(best.slug, 'cursor', `expected cursor, got ${best.slug}`);
});

test('on-device privacy floor surfaces an on-device option in top 3', () => {
  // os=mac, workflow=writing, shape=voice-first, feature=on-device,
  // privacy=on-device, budget=free
  const { top } = recommend([0, 6, 3, 4, 1, 0]);
  const slugs = top.map((p) => p.slug);
  assert.ok(
    slugs.includes('apple-intelligence') || slugs.includes('superwhisper'),
    `expected an on-device tool in top 3, got ${slugs.join(', ')}`,
  );
});

test('encode/decode round-trips answer state', () => {
  const a = [0, 2, 1, 3, 0, 2];
  assert.equal(encodeAnswers(a), '0-2-1-3-0-2');
  assert.deepEqual(decodeAnswers('0-2-1-3-0-2'), a);
  assert.deepEqual(decodeAnswers('0-x-1'), [0, null, 1]);
});

test('scoreProducts handles partial/empty answers without throwing', () => {
  assert.doesNotThrow(() => scoreProducts([], PRODUCTS));
  assert.doesNotThrow(() => scoreProducts([null, null, null, null, null, null], PRODUCTS));
});

test('recommend throws on non-array input', () => {
  assert.throws(() => recommend('nope'), TypeError);
});

console.log(`\n${passed} tests passed.`);
