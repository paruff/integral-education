## Metrics

## Learning metrics (FR-19)

**Status:** first baseline recorded 2026-12-25 (P10-04a, #669). It is
provisional until the analytics checks (#586) are done.
Analytics went live on production on 2026-10-21 (GoatCounter, #586), so
aggregate counts start from that date. The delayed retention score needs the
retention study (#628). The process metrics are computed in the learner's
browser, and the first retention study does not collect them. No value
below is an estimate; a blank means "not measured".

Order matters: the delayed retention score is the headline. Process metrics
are habits, and self-report is never the headline (Soderstrom & Bjork, 2015;
Sitzmann et al., 2010).

| Tier | Metric | Source | Target | Baseline (date) |
| --- | --- | --- | --- | --- |
| Outcome | Delayed retention score, ≥7 days after the pathway | Retention study (`internal/pilots/retention-study-protocol.md`) | Effect size with interval, for the studied QuickStart | Not measured: the retention study (#628) has not run (2026-12-25) |
| Process | Reviews completed within 2 days of due | Learner's browser only (P10-02) | ≥60% for active learners | Not measured: the first study does not collect it (2026-12-25) |
| Process | Calibration gap | Learner's browser only (P10-02) | Falling over a pathway | Not measured: the first study does not collect it (2026-12-25) |
| Process | Pathway completion; return within 7 and 30 days | Learner's browser only (P10-02); analytics for the aggregate completion proxy | Baseline first, then per-site trend | 26 visits across all pages, 2026-10-21 to 2026-12-16 (may include automated traffic). Completion proxy not measured: too few visits. Return rates not measured: the first study does not collect them |
| Fit | Learners switching stage site after first visit | Hub analytics (aggregate) | Baseline; a high rate signals mis-placement | Not measured: no hub events seen in the figures read on 2026-12-25 (#586) |
| Self-report | Perceived usefulness, comfort with stage language | Study survey | Reported separately | Not measured: no study survey yet (2026-12-25) |
| Guardrail | Accessibility violations; safety reports; build | CI, issues | 0; reviewed within 72h; green | Build green (2026-12-25). Accessibility violations and safety reports not counted |

### Recording the baseline `[HUMAN-REQUIRED]`

1. Confirm the analytics tool is live on production (#586).
2. Fill the Baseline column with values and dates from the sources above.
3. Do this by 2026-11-30 (P10-04a). It was meant to happen before the
   first stage site was published; it did not, so the first values recorded
   are the baseline.
4. Compare the first stage site with the main site after 8 weeks (P9-06),
   using the rule below.

### P9-06 decision rule `[HUMAN-REQUIRED]`

Recommended by the planning audit on 2026-11-13. Confirmed unchanged by the
Product Owner on 2026-12-25 (`docs/product/review.md`). The thresholds
are judgment values with no research source. Both measures are proxies
(`docs/product/analytics-decision.md`).

- **Window:** 2026-10-21 to 2026-12-16, both sites, the `amber-to-rational`
  QuickStart.
- **Counts only if:** each site has at least 30 first-step views and the
  hub has at least 30 entries to the stage site.
- **Go:** the stage site's completion proxy is at least the main site's,
  and the switch rate is 25% or lower.
- **Revise:** one of the two holds. **Stop:** neither holds.
- **Extend:** if the minimum is not met, one extension to 2027-01-13. If
  it is still not met, record "inconclusive".
- **If inconclusive** (changed 2026-12-30, plan P9-08; before: build no
  further site): the Rational → Pluralistic site may be drafted. It is not
  published until three readers from its audience pass it
  (`internal/pilots/stage-language-cognitive-interview.md` §5). Sites are
  built one at a time: the Pluralistic → Integral site is not started until
  the second is published. Go, revise and stop are unchanged.
- **Why, and what it gives up:** the change was made before the decision
  date, when the last figures read (26 visits to all pages, 2026-12-25)
  made "inconclusive" likely. A reader pass is weaker than the comparison:
  it shows the text reads clearly to three people, not that a separate site
  helps anyone learn or stay.
- **Extended 2026-12-25:** 26 visits across all pages in the window
  (GoatCounter reports visits), so neither minimum was met. The window now
  ends 2027-01-13.
- **Copy freeze:** no changes to `sites/clear-thinking/overrides/` until
  the decision. Reader findings are logged below and applied afterwards.

| Date | Reader finding or copy change | Applied |
| --- | --- | --- |
| 2026-12-30 | Crisis help link added to Clear Thinking (P14-04, #741): a top-bar link, a footer link and one page. An owner-approved exception to the freeze; overrides unchanged. It falls inside the comparison window | On merge (add the merge date) |
| 2026-12-29 | Main-site claims and page errors fixed on the home, about and modules pages (P13-01). Clear Thinking overrides unchanged. This may change who reaches the main-site path | 2026-12-30 |
