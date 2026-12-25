import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { moduleTitle } from '@site/src/utils/moduleTitle.js';
import { buildExport, computeMetrics } from '@site/src/utils/metrics.js';
import { findVocabulary } from '../scripts/check-site-vocabulary.mjs';

const json = (path) => JSON.parse(readFileSync(path, 'utf8'));

test('moduleTitle uses the site\'s own title, and falls back to the id for a removed module', () => {
  const docs = { 'modules/amber-mythic-orientation': { title: 'Orientation: Values, Belonging, and Structure' } };
  assert.equal(moduleTitle('amber-mythic-orientation', docs), 'Orientation: Values, Belonging, and Structure');
  assert.equal(moduleTitle('old-module', docs), 'Old Module');
});

// The vocabulary gate reads source files, so it can't see text built in the browser (FR-17).
test('the saved summary shows no stage names on any stage site', () => {
  for (const site of json('sites/sites.json')) {
    const { terms, ignore } = json(`sites/${site.id}.vocabulary.json`);
    const ids = site.docs.filter((d) => d.startsWith('modules/')).map((d) => d.slice('modules/'.length));
    const modules = Object.fromEntries(ids.map((id) => [id, { completed: true }]));
    const summary = buildExport(computeMetrics({ modules }, json('src/data/pathways.json')));
    assert.ok(summary.pathways.length > 0);
    // Ignore case: a leaked id is lowercase ("amber-to-rational").
    assert.deepEqual(findVocabulary({ summary: JSON.stringify(summary) }, terms.map((t) => ({ ...t, caseSensitive: false })), ignore), []);
  }
});
