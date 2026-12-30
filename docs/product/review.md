# Review Gates

> **Status:** Accepted with the workflow in `AGENTS.md` § Workflow, 2026-10-24
> **Owner:** @paruff (Product Owner)
>
> Every human gate, what "approved" means, and the decisions taken. The
> board (GitHub Project #6) shows what is waiting: an item in **Needs human
> review** carries a **Gate** value naming one of the gates below. This
> file is the record of the outcome.

## Gates

Product work passes Intent → Spec → Design → Plan → PR → Merge/release.
Feature work (`docs/features/<slug>/`) skips Intent: Spec → Design → Plan
(`tasks.json`) → PR → Merge/release. Human steps can sit anywhere.

| Gate | Who decides | Approved means | Recorded in | On rejection |
| --- | --- | --- | --- | --- |
| Intent | Product Owner | Problem, outcome, constraints and scope are agreed | [intent.md](intent.md) status line + a log row | Item back to **In progress** with the reason in a comment; revised in the same PR |
| Spec | Product Owner | Every requirement is testable and traces to the intent or the charter | [specification.md](specification.md) status line + a log row | As above |
| Design | Product Owner | Every requirement in scope has a section with the decision, trade-offs and rejected options, consistent with `ARCHITECTURE.md` | [design.md](design.md) status line + a log row | As above |
| Plan | Product Owner | Every task has an ID, proof, dependencies, a design section and an issue | [plan.md](plan.md) status line + a log row | As above |
| PR | Product Owner. Copilot code review is advisory | CI is green, the PR template is complete (`Closes #N`, AI-Assisted Review Block), and the Product Owner merges. GitHub doesn't let you approve your own PR, so for PRs opened under @paruff the merge is the approval | GitHub (the merge, or an approving review on PRs from Copilot). No log row | "Request changes" or close; item back to **In progress** |
| Merge/release | Product Owner | A merge to `main` deploys the main site. A **release** is a stage site set to `published: true` in `sites/sites.json`, or a version in `CHANGELOG.md` | A log row for releases only | Revert PR (roll forward, `gitops` skill) |
| Human step | The named human (`internal/implementation/raci.md`): for Tier 2 sign-off, the reviewer the `safety-classification` skill requires; the Product Owner for citation checks, test-item validation and audience readers | The `[HUMAN-REQUIRED]` action is done and recorded where that step keeps its own record (citation log, safety-review issue, study files) | That record + a log row linking to it | Item to **Blocked**, naming what's missing |

AI drafts, humans approve: an agent never records an approval on a
human's behalf, and never adds a log row that says "approved" without a
link to where the human gave it.

## Decision log

Append new rows at the bottom. Scope is `product` or a feature slug.

| Date | Scope | Gate | Item | Decision | Decider | Link |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-10-18 | product | Intent | Charter v0.2: self-paced scope, FR-15 retention measure replaces O4 | Approved | @paruff | #509 |
| 2026-10-18 | product | Spec | [specification.md](specification.md) rebuilt around self-paced learning evidence | Approved | @paruff | PR #560 |
| 2026-10-18 | product | Human step | Fifteen AI-sourced citations checked against their sources | Done | @paruff | #510, [citation log](specification.md#citation-check-log-p1-02-510) |
| 2026-10-18 | product | Human step | Safety Lead named for Tier 2 review | Done | @paruff | #511 |
| 2026-10-19 | product | Design | Stage sites built from this repo, not forks (P9-01) | Approved | @paruff | #416, `STAGE-SITES.md` |
| 2026-10-21 | product | Design | Cookieless, aggregate-only site analytics (P10-01) | Approved | @paruff | #532, PR #587 |
| 2026-10-21 | product | Design | GoatCounter chosen as the analytics tool (P10-01a) | Approved | @paruff | #586, [analytics-decision.md](analytics-decision.md#tool-chosen-p10-01a) |
| 2026-10-21 | product | Release | Clear Thinking stage site published | Approved | @paruff | PR #619 |
| 2026-10-21 | product | Design | One internal stage-name set (P12-01) | Approved | @paruff | PR #620 |
| 2026-10-24 | product | Intent | [intent.md](intent.md) | Approved | @paruff | PR #632 |
| 2026-10-24 | product | Plan | [plan.md](plan.md) | Approved | @paruff | PR #632 |
| 2026-11-09 | product | Plan | [plan.md](plan.md): open rows rewritten to match the code (P3-03, P5, P9, P10, P12) | Approved (merged by @paruff 2026-11-09) | @paruff | PR #663 |
| 2026-11-13 | product | Release | Clear Thinking was published (2026-10-21) before the three FR-17 audience readers, as a deliberate trial so that readers read the live site | Decided | @paruff | [audit](../audits/2026-11-13-planning-audit.md) finding 3; the PR adding this row |
| 2026-11-13 | product | Plan | Next release is `v0.3.0-alpha`, cut at the P9-06 decision; the retention study (P5) starts after it | Decided | @paruff | audit questions 1 and 5; the PR adding this row |
| 2026-11-13 | product | Plan | P9-06 rule: minimum 30 views per site and 30 hub entries, switch rate 25% or lower, one 4-week extension, copy freeze | Recommended by the audit; owner confirms the numbers by 2026-11-30 | @paruff | [plan.md](plan.md) P9-06 |
| 2026-11-13 | product | Intent | [intent.md](intent.md): counts dated, baseline signal corrected | Pending | @paruff | the PR adding this row |
| 2026-11-13 | product | Spec | [specification.md](specification.md): FR-19 target and acceptance, NFR-07 added | Pending | @paruff | the PR adding this row |
| 2026-11-13 | product | Plan | [plan.md](plan.md): goals, owner's queue, Spec column, Later, archive | Pending | @paruff | the PR adding this row |
| 2026-11-13 | product | Design | [design.md](design.md) is still Draft; no Design-gate row exists for the file as a whole | Pending | @paruff | — |
| 2026-12-25 | product | Intent | [intent.md](intent.md): 2026-11-13 revision | Approved | @paruff | the PR adding this row |
| 2026-12-25 | product | Spec | [specification.md](specification.md): 2026-11-13 revision | Approved | @paruff | the PR adding this row |
| 2026-12-25 | product | Plan | [plan.md](plan.md): 2026-11-13 revision | Approved | @paruff | the PR adding this row |
| 2026-12-25 | product | Design | [design.md](design.md) | Approved | @paruff | the PR adding this row |
| 2026-12-25 | product | Plan | P9-06 rule in [METRICS.md](../METRICS.md): 30 views per site, 30 hub entries, switch rate 25% or lower | Confirmed unchanged | @paruff | the PR adding this row |
| 2026-12-25 | product | Plan | P9-06: 26 visits across all pages, 2026-10-21 to 2026-12-16, below the minimum of 30. Proxies not computed | Extended once to 2027-01-13; no go, revise or stop yet | @paruff | the PR adding this row |
| 2026-12-25 | product | Design | Rules for the retention study's form tool, with strictly necessary session cookies allowed (P5-01) | Approved | @paruff | [#530 comment](https://github.com/paruff/integral-education/issues/530#issuecomment-8065075832), [analytics-decision.md](analytics-decision.md#study-test-form-p5-01) |
| 2026-12-25 | product | Design | LimeSurvey Cloud chosen as the retention study's form tool (P5-01) | Approved | @paruff | [#530 comment](https://github.com/paruff/integral-education/issues/530#issuecomment-8065164241), [analytics-decision.md](analytics-decision.md#study-test-form-p5-01) |
| 2026-12-25 | product | Design | Date stamps kept on in the retention study's forms (P5-01) | Approved | @paruff | [#530 comment](https://github.com/paruff/integral-education/issues/530#issuecomment-8065565579), [analytics-decision.md](analytics-decision.md#study-test-form-p5-01) |
| 2026-12-25 | product | Design | Withdrawal cut-off date for the retention study: data deleted on request until then, analysis only after it (P5-01) | Approved | @paruff | [#530 comment](https://github.com/paruff/integral-education/issues/530#issuecomment-8065941266), `internal/pilots/retention-study-protocol.md` §4 |
| 2026-12-25 | product | Plan | [plan.md](plan.md): row P5-01c added; P10-03 and P10-04a no longer describe learner exports as study data | Approved | @paruff | [#530 comment](https://github.com/paruff/integral-education/issues/530#issuecomment-8075255805) |
| 2026-12-25 | product | Design | [design.md](design.md) §9: the My Progress export is for the learner's own records | Approved | @paruff | [#530 comment](https://github.com/paruff/integral-education/issues/530#issuecomment-8075255805) |
| 2026-12-25 | product | Design | Completer definition for the retention study: reports finishing the QuickStart and takes the delayed test (P5-01) | Approved | @paruff | [#530 comment](https://github.com/paruff/integral-education/issues/530#issuecomment-8075255805), `internal/pilots/retention-study-protocol.md` §7 |
| 2026-12-25 | product | Plan | [plan.md](plan.md): row P9-07 added, module titles in "View my stored data" | Approved | @paruff | [#720 comment](https://github.com/paruff/integral-education/issues/720#issuecomment-8077537149) |
| 2026-12-26 | product | Design | Retention study consent: US adults only; withdrawal date 25 weeks after the last person joins, deletion 12 weeks later; ticked boxes as the consent record; contact list in an encrypted local file (P5-01). Ethics review and the wording as a whole are still open | Approved | @paruff | [#530 comment](https://github.com/paruff/integral-education/issues/530#issuecomment-8089073949), `internal/pilots/retention-study-consent.md` §5 |
| 2026-12-29 | product | Plan | [plan.md](plan.md): row P13-01 added, claims and page fixes as an exception to the current goal | Pending | @paruff | the PR adding this row |
| 2026-12-30 | product | Plan | [plan.md](plan.md) and [METRICS.md](../METRICS.md): three stage sites, one at a time; after an inconclusive P9-06 the next may be drafted, published only after a reader pass (P9-08) | Pending | @paruff | the PR adding this row |
| 2026-12-30 | product | Spec | [specification.md](specification.md): flagged concern 4 reworded to match (P9-08) | Pending | @paruff | the PR adding this row |
| 2026-12-30 | product | Plan | [plan.md](plan.md): goals G9 to G11, § Stages, rows P14 and P7 pulled from Later, owner's queue updated (#708) | Pending | @paruff | the PR adding this row |
| 2026-12-30 | product | Plan | [plan.md](plan.md): row P11-13 added, the `domutils` advisories that P11-11 could not clear (#751) | Pending | @paruff | the PR adding this row |
| 2026-12-30 | product | Plan | [plan.md](plan.md): row P13-01 added (the 2026-12-29 Pending row) | Approved | @paruff | the PR adding this row |
| 2026-12-30 | product | Plan | [plan.md](plan.md) and [METRICS.md](../METRICS.md): three stage sites, one at a time (P9-08; the 2026-12-30 Pending row) | Approved | @paruff | the PR adding this row |
| 2026-12-30 | product | Spec | [specification.md](specification.md): flagged concern 4 reworded (P9-08) | Approved | @paruff | the PR adding this row |
| 2026-12-30 | product | Plan | [plan.md](plan.md): goals G9 to G11, § Stages, rows P14 and P7, owner's queue (#708) | Approved | @paruff | the PR adding this row |
| 2026-12-30 | product | Plan | [plan.md](plan.md): P14-04, the help link on Clear Thinking, ships without waiting for P9-06; safety review still required | Approved | @paruff | [#741 comment](https://github.com/paruff/integral-education/issues/741#issuecomment-8224927611) |
