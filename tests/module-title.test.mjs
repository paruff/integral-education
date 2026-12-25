import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { moduleTitle, withModuleTitles } from '@site/src/utils/moduleTitle.js';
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

const KEY = 'iel_site_progress_v1';
const REFLECTIONS = 'iel_site_reflections_v1';

test('stored data view: no module id is shown for any module on any stage site', () => {
  for (const site of json('sites/sites.json')) {
    const ids = site.docs.filter((d) => d.startsWith('modules/')).map((d) => d.slice('modules/'.length));
    const docs = Object.fromEntries(ids.map((id, i) => [`modules/${id}`, { title: `Title ${i}` }]));
    const stored = {
      [KEY]: {
        modules: Object.fromEntries(ids.map((id) => [id, { completed: true }])),
        retrievalSchedule: Object.fromEntries(ids.map((id) => [id, { intervalIndex: 1 }])),
        reviewLog: ids.map((moduleId) => ({ moduleId, results: [] })),
      },
    };
    const shown = JSON.stringify(withModuleTitles(stored, docs));
    assert.ok(ids.length > 0);
    assert.deepEqual(ids.filter((id) => shown.includes(id)), []);
  }
});

test('stored data view: every entry stays, even when modules share a title or have no page', () => {
  const docs = { 'modules/a': { title: 'Same' }, 'modules/b': { title: 'Same' } };
  const stored = {
    [KEY]: {
      modules: { a: { level: 1 }, b: { level: 2 }, 'old-module': { level: 3 } },
      retrievalSchedule: { b: { intervalIndex: 1 } },
      reviewLog: [{ moduleId: 'b', at: 'x' }, { moduleId: 'a', at: 'y' }],
      lastUpdated: 'z',
    },
  };
  const before = structuredClone(stored);
  assert.deepEqual(withModuleTitles(stored, docs), {
    [KEY]: {
      modules: { Same: { level: 1 }, 'Same (2)': { level: 2 }, 'Old Module': { level: 3 } },
      // The same module has the same label everywhere, so entries can be matched up.
      retrievalSchedule: { 'Same (2)': { intervalIndex: 1 } },
      reviewLog: [{ moduleId: 'Same (2)', at: 'x' }, { moduleId: 'Same', at: 'y' }],
      lastUpdated: 'z',
    },
  });
  assert.deepEqual(stored, before, 'the stored data is not changed');
});

test('stored data view: the learner\'s own writing and unexpected values are shown as they are', () => {
  const docs = { 'modules/a': { title: 'Title A' } };
  const stored = {
    [REFLECTIONS]: { v: 2, days: { '2026-12-25': { happened: 'a', felt: 'I read modules/a' } } },
    iel_reflections_v1: { happened: 'a' },
    iel_site_broken: '{not json',
    iel_site_null: null,
    [KEY]: { modules: null, reviewLog: [null, { at: 'x' }] },
  };
  assert.deepEqual(withModuleTitles(stored, docs), stored);
});
