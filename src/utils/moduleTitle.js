// The title a learner sees for a stored module id. `docs` is the current site's own doc list
// (useDocsVersion().docs), so a stage site shows its own wording. Ids can contain stage names
// (FR-17), so they are only prettified for a module this site no longer has.
export function moduleTitle(id, docs = {}) {
  return docs[`modules/${id}`]?.title ?? id.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

// A copy of readLearnerData()'s result with titles in place of module ids, for showing to the
// learner. Only the three places useProgress writes an id are changed, never the learner's own
// writing. Modules that share a title are numbered, so no entry hides another (NFR-05).
export function withModuleTitles(stored, docs = {}) {
  return Object.fromEntries(Object.entries(stored).map(([key, value]) => [key, isObject(value) ? titled(value, docs) : value]));
}

function titled(progress, docs) {
  const labels = new Map();
  const used = new Set();
  const label = (id) => {
    if (!labels.has(id)) {
      const title = moduleTitle(id, docs);
      let unique = title;
      for (let n = 2; used.has(unique); n += 1) unique = `${title} (${n})`;
      used.add(unique);
      labels.set(id, unique);
    }
    return labels.get(id);
  };
  const shown = { ...progress };
  for (const field of ['modules', 'retrievalSchedule']) {
    if (isObject(shown[field])) {
      shown[field] = Object.fromEntries(Object.entries(shown[field]).map(([id, entry]) => [label(id), entry]));
    }
  }
  if (Array.isArray(shown.reviewLog)) {
    shown.reviewLog = shown.reviewLog.map((r) => (typeof r?.moduleId === 'string' ? { ...r, moduleId: label(r.moduleId) } : r));
  }
  return shown;
}
