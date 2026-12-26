import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { findVocabulary } from '../scripts/check-site-vocabulary.mjs';

// Learners on a stage site never meet these words (FR-17), so a retention question that uses
// one would test vocabulary they were not taught.
test('retention questions and keys use no word that is barred from the Clear Thinking site', () => {
  const lines = readFileSync('internal/pilots/retention-test-items.md', 'utf8').split('\n');
  const items = lines.filter((l) => /^- \*\*[AB]\d+\.\*\*/.test(l));
  assert.equal(items.length, 28);
  const headings = lines.filter((l) => /^\*\*M\d · /.test(l));
  assert.equal(headings.length, 14);
  const { terms, ignore } = JSON.parse(readFileSync('sites/clear-thinking.vocabulary.json', 'utf8'));
  const barred = [...terms, { term: 'Mythic' }].map((t) => ({ ...t, caseSensitive: false }));
  const texts = Object.fromEntries([...items, ...headings].map((l, i) => [`${i}: ${l.slice(0, 60)}`, l]));
  assert.deepEqual(findVocabulary(texts, barred, ignore), []);
});
