# Decision: Site Analytics (P10-01)

> **Status:** Decided
> **Decided by:** @paruff, 2026-10-21 (#532)
> **Implements:** FR-19 and NFR-05 in `specification.md`

## Decision

The main site and every stage site use **cookieless, aggregate-only**
analytics. The other option, no analytics at all, was not chosen.

## Why

- **Without it, P9-06 has no data.** FR-19 needs a per-site trend and the
  hub switch rate to compare the first stage site with the main site.
  Without analytics, the only data would come from learners who export
  their metrics in a study, which is too few to show a trend.
- **Learner data stays in the browser.** Progress, answers, ratings and
  reflections are personal developmental material. NFR-05 keeps them in the
  learner's browser, and this decision doesn't change that: analytics
  counts page visits, never what a learner writes or rates.
- **No identity, so nothing to leak.** The tool stores nothing on the
  learner's device and keeps no visitor ID, so the counts can't be traced
  back to a person or joined across days.

## Rules

These rules cover site analytics only. The retention study's test form has its
own rules: see [Study test form](#study-test-form-p5-01).

Allowed:

- Page views per page and per site, referrer and broad device type, as
  aggregate counts.
- Aggregate counts for a fixed list of events: entering a stage site from
  the hub, and the hub's "choose again" link. Anything else needs a change
  to this file.

Never:

- Cookies, `localStorage` or any other device storage set by the tool;
  fingerprinting; a visitor ID that persists across sessions or days.
- Anything from `useProgress`, `RetrievalPrompt`, `RetrievalCard` or
  reflections, including answers, self-ratings, scores, schedules or free
  text.
- Per-visitor records or exports; advertising or cross-site tracking.
- Running on PR builds or local builds: production deploys only.

A short privacy note, linked from every site's footer, says what is
counted and what isn't.

## What this means for FR-19

| FR-19 metric | Source after this decision |
| --- | --- |
| Pathway completion | Local (P10-02). Analytics adds an aggregate proxy: views of a QuickStart's last step divided by views of its first step |
| Return within 7 and 30 days | **Local only.** Cookieless analytics can't tell a returning visitor from a new one, so return rates are computed only in the learner's browser (P10-02) |
| Stage-site switch rate | Aggregate proxy: "choose again" events divided by hub-to-site entries. It is not a per-learner rate |

Both proxies must be labelled as proxies wherever they're reported.

## Tool choice (P10-01a)

This decision doesn't pick a tool. Whichever tool is chosen must:

1. Load from a script tag on a static GitHub Pages site, without blocking
   rendering.
2. Meet the rules above, as confirmed in its own documentation.
3. Count the two events above, or the page paths that stand in for them.
4. Export aggregate data for the baseline in P10-04.
5. Be free or low-cost; open source and self-hostable is preferred.

Candidates to check against these criteria: GoatCounter, Plausible,
Cloudflare Web Analytics. Their feature claims have not been verified here.

## Tool chosen (P10-01a)

- **Tool:** GoatCounter, hosted (site code `paruff`). Chosen by @paruff,
  2026-10-21, on `analytics-tool-shortlist.md`.
- **Why:** free, and its own documentation states no cookies, no
  localStorage and no stored IP, which meets the "never" rules above.
- **How it is loaded:** only by the deploy build on `main`
  (`.github/workflows/ci-quality.yml`), through `analytics.js`. PR and local
  builds never load it. The script is our own vendored copy
  (`static/js/goatcounter-count.js`, ISC licence), not `gc.zgo.at/count.js`: it runs
  on the same origin as learners' stored journals, so it must not change under us.
  Two local edits keep the URL's query string (e.g. a `/search?q=` term) from ever
  being sent; `tests/analytics.test.mjs` fails if a refresh loses them.
- **Events counted:** `enter-stage-site` and `choose-again`, plus page views.
- **Checked 2026-10-21 (live site, from the outside):** the production page
  carries the `count.js` tag and the footer privacy note; the count endpoint
  sends no `Set-Cookie`; `count.js` touches `localStorage` only for the
  `skipgc` owner opt-out flag (read on normal visits, written only when the
  site owner opts out). **Still to confirm in browser devtools:** no cookie
  and no storage entry appear on a normal visit, and the `enter-stage-site`
  and `choose-again` clicks register on the dashboard.
- **Open:** whether the GoatCounter export is enough for the P10-04
  baseline has not been confirmed.

## Study test form (P5-01)

The retention study needs a form tool, which is a new data processor. The
analytics rules above can't apply to it as written: the study pairs each
learner's pre-test with their own delayed test, so it needs one record per
participant code. The analytics rules themselves don't change.

**Rules for the form tool** (approved by @paruff, 2026-12-25;
[cookie exception](https://github.com/paruff/integral-education/issues/530#issuecomment-8065075832),
[date stamps](https://github.com/paruff/integral-education/issues/530#issuecomment-8065565579)):

1. **No tracking by the tool.** No cookies or other device storage set by the
   tool, except strictly necessary session cookies. No fingerprinting, no
   advertising or cross-site tracking, and nothing taken automatically from
   learners' stored progress or reflections.
2. **Study exception.** With consent, one record per random participant code,
   holding only test and survey answers and the form's date stamps. Only
   aggregates are published.
3. **Contact details stay out.** The Product Owner keeps the contact-to-code
   list outside both the form tool and the repository. The form never asks for
   a name or email.

**Tool chosen:** LimeSurvey Cloud, by @paruff, 2026-12-25
([decision](https://github.com/paruff/integral-education/issues/530#issuecomment-8065164241)), from [form-tool-shortlist.md](form-tool-shortlist.md).

**Why:** it is the only shortlisted tool whose documented cookies fit rule 1:
[a session cookie and a security cookie](https://www.limesurvey.org/manual/Data_protection#Cookies_LimeSurvey_sets).
This comes from its documentation and has not been tested.

**Required settings**, checked before the survey is activated because
LimeSurvey then [locks most of them](https://www.limesurvey.org/manual/Notifications_%26_data):

- "Set cookie to prevent repeated participation", Save IP address, Save
  referrer URL and Save timings: all off.
- Date stamp: on. It records when each response was started, last changed and
  submitted, which helps check the 7-day gap.
- "Anonymized responses": off. With it on, LimeSurvey
  [replaces the submission date and removes the link](https://www.limesurvey.org/manual/Set_up_an_anonymous_survey)
  between access codes and answers.
- The participant code is a question in the form.

**Open, to settle before any learner uses the form:**

- Hosting country (chosen by the Product Owner).
- The plan. The free plan does not fit: it allows
  [25 responses a month](https://www.limesurvey.org/manual/The_free_plan) across all surveys, and three forms for 20–40
  people means up to 60–120. At the limit a free site
  [locks](https://www.limesurvey.org/manual/How_responses_are_counted_and_what_happens_at_your_limit), so answers can't be exported and surveys can't be opened,
  which could block a deletion request. It also doesn't allow
  [external links](https://www.limesurvey.org/manual/The_free_plan) in survey texts on sites created from January 2026.
- Consent wording that tells learners dates and times are recorded.
- How long LimeSurvey keeps backups of deleted responses: UNVERIFIED. Its manual
  says backups are [made daily, encrypted and kept in the hosting country](https://www.limesurvey.org/manual/Where_your_survey_data_is_stored_and_how_it_is_protected),
  but not for how long.
- A devtools check of cookies and storage on the live form, and a test
  response submitted, exported and deleted.
