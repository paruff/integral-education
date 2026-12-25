// The title a learner sees for a stored module id. `docs` is the current site's own doc list
// (useDocsVersion().docs), so a stage site shows its own wording. Ids can contain stage names
// (FR-17), so they are only prettified for a module this site no longer has.
export function moduleTitle(id, docs = {}) {
  return docs[`modules/${id}`]?.title ?? id.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}
