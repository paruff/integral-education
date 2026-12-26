---
id: retention-study-protocol
title: Self-Paced Retention Study Protocol
sidebar_label: Retention Study Protocol
description: Protocol for the FR-15 study. Learners complete one QuickStart on their own, then take a delayed retention test at least 7 days after the last module.
tags: [pilot, retention, fr-15, fr-19]
---

## Self-Paced Retention Study Protocol

**Status:** draft for human review (P5-01, #530). Supersedes the facilitated
runbook in `archive/pilot-runbook-20-40.md` (#20). Recruiting, consent, item
validation and interpretation are `[HUMAN-REQUIRED]`.

## 1. Question

After completing one QuickStart on their own, how much do learners still
remember at least 7 days after their last module? This is the headline
outcome of FR-19. It is a delayed test, not an in-session score, because
performance during study is a poor guide to lasting learning (Soderstrom &
Bjork, 2015).

Secondary questions, reported separately:

- Did learners choose the right starting QuickStart (absorbs `prod-04`)?
- How useful and comfortable did learners find the material? (Self-report;
  never the headline, since it tracks satisfaction more than learning:
  Sitzmann et al., 2010.)

## 2. Design

- **Self-paced.** No facilitator, no live sessions. Learners work in their
  own browser on their own schedule.
- **One QuickStart per learner.** Which one is the learner's own choice
  from the hub (FR-03 stays descriptive, never placement). Report results
  per QuickStart and per stage site.
- **Comparison.** Phase 1 is single-arm: scores are described with an
  effect size and interval against the pre-test of the same learner.
  A between-site comparison (P9-06) is a later, separate analysis.
- **Sample.** Target 20–40 adults. Too small for efficacy claims, so
  results are labelled **preliminary** (see §8).

## 3. Timeline

| When | Step |
| --- | --- |
| Day 0 | Consent, short baseline quiz (pre-test) on the chosen QuickStart's content, QuickStart choice recorded |
| Days 0–N | Learner completes the QuickStart at their own pace; last-module date is recorded by the learner |
| Last module + ≥7 days | Delayed retention test, same construct, different items (see §5) |
| Same day as delayed test | Self-report survey (separate form) and the "right QuickStart?" question |

A reminder is sent by the researcher on day 7 after the learner reports
finishing. Learners who test earlier than 7 days are excluded from the
headline analysis and kept in a sensitivity analysis.

## 4. Participants and Safety

- Adults 18+ living in the United States, recruited by a human. No clinical claims; this is not therapy.
- Exclude the shadow-work QuickStart from this study (self-paced shadow work
  needs the stop rules and screening in the safety skill; run it only after
  `safety-review` signs off).
- Participation is voluntary and withdrawable at any time.
- Data is deleted on request up to a withdrawal cut-off date, stated in the
  consent sheet: 25 weeks after the last person joins. Work out the calendar
  date before recruiting, and start the analysis only once it has passed.
  Individual answers and the contact list are deleted 12 weeks after it. For a later request,
  delete whatever individual data is still held; group results already
  calculated stay.
- Draft consent wording is in `retention-study-consent.md`. No one is
  recruited until a human approves it `[HUMAN-REQUIRED]`.

## 5. Measures

**Headline: delayed retention score.** Percentage correct on the delayed
test. Items are retrieval questions (free recall and short application),
drafted with AI and validated by a human (P5-02, `[HUMAN-REQUIRED]`).
Two parallel item sets (A and B) are used so the pre-test and delayed test
differ; set assignment is randomised per learner.

**Self-report (separate table, never headline):** perceived usefulness,
comfort with the stage language, and "Did you pick the right starting
QuickStart?" (yes / no / unsure, plus a free-text reason).

## 6. Data Handling

- No identifiers in the data file; learners get a random participant code.
- The study collects no progress data from the learner's browser (reviews,
  calibration, completion or return visits), and learners are not asked to
  share it.
- No reflections or card answers are collected. Test and survey responses are
  entered into the study's forms only.
- The form tool is LimeSurvey Cloud. Its rules, required settings and open
  checks are in `docs/product/analytics-decision.md` § Study test form. No
  learner uses the form until those checks are done.
- Learners type their participant code into each form, so the pre-test and
  delayed test can be paired. The forms never ask for a name or email.
- The form tool records the date and time of each response, to help check the
  7-day gap. The consent wording must say so.
- The Product Owner keeps the list matching contact details to codes in an
  encrypted file on their own computer, not synced to a cloud service, and
  outside the form tool and the repository. It is used only to send the day-7
  reminder and to find a learner's records when they withdraw.
- The consent record is the ticked boxes stored with the participant code, plus
  a dated copy of the exact consent sheet used.
- On withdrawal, delete the learner's records from the form tool and from
  every exported copy, then their entry in the contact list.
- Store data outside the repository. Publish only aggregates.

## 7. Analysis

- Primary: mean delayed score with a 95% confidence interval; standardized
  effect size (Cohen's d, paired, with interval) of delayed vs. pre-test.
- Report per QuickStart and per stage site, with n shown. Suppress cells
  with n < 5.
- Self-report reported in its own table with a clear label.
- Mis-placement: share answering "no" to the right-QuickStart question.
- Completers are learners who report finishing the QuickStart and take the
  delayed test. Intention-to-treat covers everyone who took the pre-test.
  Report both.
- Report dropout at the steps the study can see: took the pre-test, reported
  finishing, took the delayed test.

## 8. Reporting Rules

- Label the report **preliminary**. One study of this size supports no
  efficacy claim; state limits (self-selection, no control, small n, and
  completion that is self-reported: skipped modules are not detected).
- Never present self-report as evidence of learning.
- Record deviations from this protocol in the report (P5-03, absorbs #21).

## 9. Review Checklist

- [ ] Protocol reviewed by a human `[HUMAN-REQUIRED]`
- [ ] Consent wording approved
- [ ] Sample size and exclusion rules accepted
- [ ] Hand off to P5-02 (item drafting and validation)

## References

- Soderstrom, N. C., & Bjork, R. A. (2015). Learning versus performance: An
  integrative review. *Perspectives on Psychological Science*, 10(2), 176–199.
- Sitzmann, T., Ely, K., Brown, K. G., & Bauer, K. N. (2010). Self-assessment
  of knowledge: A cognitive learning or affective measure? *Academy of
  Management Learning & Education*, 9(2), 169–191.
