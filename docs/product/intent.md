# Product Intent

> **Status:** Accepted by the Product Owner, 2026-10-24
> ([review.md](review.md))
> **Owner:** @paruff
> **Date:** 2026-10-02 (revised 2026-11-13: counts dated, baseline signal
> corrected; the revision was approved 2026-12-25)
> **Relationship:** mission and scope come from
> `internal/implementation/product-charter.md`. This file states the learning
> direction that `specification.md` and `plan.md` must serve.

## Problem

Adult learners who want to grow their capacity across cognitive, emotional,
moral, interpersonal, somatic and spiritual lines have no **self-paced**
resource that is both developmentally organized and built on how people
actually learn and remember.

The platform has 77 modules and 13 QuickStarts. Two weaknesses limit it.

1. **Learning that may not last.** Research on durable learning (summarized in
   Brown, Roediger & McDaniel, *Make It Stick*, 2014) shows that rereading
   and fluent-feeling study build little lasting memory. Effortful retrieval,
   spacing and interleaving do. On 2026-10-02 only 59 of 77 modules ended
   with spaced retrieval (and on 2026-10-18 only 8 of those rendered a
   working prompt), and the rest of the toolkit wasn't applied consistently.
2. **Evidence standards are uneven.** The developmental frameworks that
   organize the content (AQAL, Spiral Dynamics) have weak or contested
   empirical support, yet some content presents them as findings.

## Proposed outcome

A **self-paced** learning product, organized by a developmental lens and
built on learning-science evidence:

- **How people learn is held to evidence.** A learning technique becomes a
  requirement only if the evidence for it is rated **Strong**
  (`internal/quality/instructional-design-protocol.md` §7). Moderate
  techniques are allowed with their caveats. Weak or contested ideas are
  design stances, never requirements.
- **Make It Stick, applied to every module.** Retrieval practice, spacing,
  interleaving, elaboration, generation, reflection and calibration are
  built into each module and pathway. They target the most common
  self-study trap: mistaking familiarity for mastery.
- **Built for learners working alone.** No instructor, cohort or facilitator
  is assumed. Self-paced learners drop out at high rates, and those who
  plan and monitor their own learning do better. So pathways supply the
  structure a teacher would otherwise provide: planning prompts, visible
  progress, scheduled reviews and honest self-checks.
- **Visuals that explain.** Diagrams carry the structure of an idea next
  to the text that describes it, and never decorate.
- **Focused stage sites in the learner's own language.** Each stage
  transition gets its own site, written in that audience's register. There
  is no direct evidence for this, so one site launches first and is
  measured against the main site.
- **What is taught is labelled honestly.** AQAL and stage models stay the
  organizing map, labelled a lens, not a finding. Any developmental claim
  shown to learners carries its evidence tier.

### Success signals (to be confirmed in `specification.md`)

| Signal | 2026-10-02 | 2026-11-13 | Target |
| --- | --- | --- | --- |
| Modules ending in spaced retrieval (`RetrievalPrompt`) | 59 / 77 | 77 / 77 (`check-retention.mjs`) | 77 / 77 |
| Modules applying the full Make It Stick toolkit (FR-05 to FR-09) | not tracked | checked by `check-toolkit.mjs` in CI | 100% of new and revised modules |
| QuickStarts with a planning prompt and visible progress | not tracked | 13 / 13 (`check-quickstarts.mjs`) | 13 / 13 |
| Developmental claims carrying an evidence tier | not tracked | 255 tags, none yet checked by a human (P3-03) | 100% of new and revised modules |
| Retention measured objectively | none | none (P5, after P9-06) | ≥1 self-paced study with a delayed retention test (≥7 days) |
| QuickStarts with a pathway map; modules with explanatory visuals | 0 / 13; 0 / 77 | 13 / 13 maps; module visuals added in P8-03 | 13 / 13; 100% of revised modules |
| Learning metrics (FR-19) baselined | none | none. The first site launched without one | First values recorded in `docs/METRICS.md` by 2026-11-30 (P10-04a) |
| Stage sites live and measured | 0 | 1 live (2026-10-21), decision due 2026-12-16 | 1, compared with the main site before deciding on the others |

## Affected users and systems

- **Learners:** self-directed adults working alone (personas in
  `discovery-draft.md`).
- **Systems:** module and QuickStart content (`docs/`), the learning
  components (`RetrievalPrompt`, `RetrievalCard`, `useProgress`), and
  `scripts/validate-frontmatter.js`.

## Constraints

- **Educational, not clinical.** No therapy, diagnosis or clinical outcome
  claims (charter §3.2).
- **No server.** Learner data stays in the learner's browser
  (`ARCHITECTURE.md` § Key Architectural Decisions #1).
- **Safety tiering and consent** per the safety standard. Tier 2/3 content
  needs human safety sign-off.
- **No fabricated evidence.** Every citation is checked against its source
  by a human before merge.
- **Accessibility:** WCAG 2.2 AA.

## Out of scope

- Instructor-led, cohort or facilitated delivery.
- Algorithmic placement, grading or personalized AI coaching (charter §3.2).
- Replacing AQAL as the organizing map.

## Decisions taken (2026-10-02)

| Question | Decision |
| --- | --- |
| Evidence status of AQAL and stage models | A lens, not evidence. Organizes content but is never cited as a finding. |
| Delivery mode | Self-paced only. |
| How retention is verified | A delayed retention test in a self-paced study. Self-report is reported separately and never as the headline. |

## Open questions

Answered questions stay listed with where they were decided
([review.md](review.md) § Decision log).

1. ~~**Charter amendment.**~~ Resolved 2026-10-18: charter v0.2 (#509).
2. ~~**Safety reviewer.**~~ Resolved 2026-10-18: Safety Lead named in
   `raci.md` (#511).
3. **Retention test items.** Who validates them? AI may draft items but must
   not validate them.
4. **Fork scope** (#415, #416). Stage sites, not forks, decided 2026-10-19
   (P9-01). Still open: where Magic/Red content sits (`STAGE-SITES.md`).
5. ~~**Which stage site launches first?**~~ Resolved 2026-10-19: Amber →
   Rational (Clear Thinking), published 2026-10-21 (PR #619).
6. ~~**Site analytics.**~~ Resolved 2026-10-21: cookieless aggregate-only
   ([analytics-decision.md](analytics-decision.md)).
