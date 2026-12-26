# Tool Shortlist: Retention Study Test Form (P5-01b)

> **Status:** Draft for the Product Owner. It does not choose or recommend a tool; the Product Owner picks in P5-01 (#530).
> **Evidence:** the vendors' own pages, read 2026-12-25. Each claim links to its source. **UNVERIFIED** means the vendor's pages read did not confirm it. Nothing here was tested in a live form.

**Main finding:** LimeSurvey Cloud is the only candidate whose documented cookies fit the rules, provided its repeat-blocking cookie stays off. How long it keeps deleted responses is UNVERIFIED. Tally and CryptPad document browser storage that rule 1 forbids. Formbricks, by its own description, keeps fields that amount to a browser fingerprint. Google documents advertising cookies, though their use on form pages is UNVERIFIED.

## Rules used

The rules in [analytics-decision.md](analytics-decision.md) were written for site analytics. Two of them (no per-visitor records, no ID that lasts across days) would rule out any paired pre-test and delayed test. The Product Owner approved these three rules for the form tool on 2026-12-25, and the same day [amended rule 1](https://github.com/paruff/integral-education/issues/530#issuecomment-8065075832) to allow strictly necessary session cookies:

1. **No tracking by the tool.** No cookies or other device storage set by the tool, except strictly necessary session cookies. No fingerprinting, no advertising or cross-site tracking, and nothing taken automatically from learners' stored progress or reflections.
2. **Study exception.** With consent, one record per random participant code, holding only test and survey answers. Only aggregates are published.
3. **Contact details stay out.** The Product Owner keeps the contact-to-code list outside both the form tool and the repository. The form never asks for a name or email.

They are not yet written into `analytics-decision.md` or the [study protocol](https://github.com/paruff/integral-education/blob/main/internal/pilots/retention-study-protocol.md); P5-01 covers both edits.

## What each tool stores, where, and for how long

| Tool | Stored with a response | Where | How long | Cookies and browser storage |
|---|---|---|---|---|
| **LimeSurvey Cloud** | Answers. Dates are [on by default](https://www.limesurvey.org/manual/Notifications_%26_data); IP address, referrer and timings are off by default | [The country hosting your survey site](https://www.limesurvey.org/manual/Data_protection), backups included. Germany and Finland are among the seven options; a new site is placed on the closest servers, and support can move it | Period after deletion, including backups: UNVERIFIED | [Session cookie and a security (CSRF) cookie](https://www.limesurvey.org/manual/Data_protection#Cookies_LimeSurvey_sets). On Cloud the session cookie ends when the session times out, 8 hours by default; the CSRF cookie ends when the browser closes. A one-year cookie is set only if you turn on repeat blocking |
| **Tally** | Answers. [IP addresses are not stored](https://tally.so/help/prevent-duplicate-submissions) with submissions; a hashed value is kept if you block repeats by IP. Other automatic fields: UNVERIFIED | [Europe](https://tally.so/help/gdpr); hosting is listed as Google Cloud, Belgium | [As long as you choose](https://tally.so/help/gdpr); deleted data leaves backups within 90 days | [A random Respondent ID in local storage](https://tally.so/help/prevent-duplicate-submissions), assigned to every new respondent. When it expires, and any cookies on form pages: UNVERIFIED |
| **CryptPad (cryptpad.fr)** | Answers, [end-to-end encrypted](https://cryptpad.org/apps/form/). The server [sees IP address and browser](https://docs.cryptpad.org/en/user_guide/security.html); the policy says [only the first three numbers of the IP are stored](https://cryptpad.fr/pad/#/2/pad/view/GcNjAWmK6YDB3EO2IipRZ0fUe89j43Ryqeb4fjkjehE/) | [France, hosted by OVH](https://cryptpad.fr/pad/#/2/pad/view/GcNjAWmK6YDB3EO2IipRZ0fUe89j43Ryqeb4fjkjehE/) | A form not saved in a drive is [destroyed after 90 days of inactivity](https://docs.cryptpad.org/en/user_guide/apps/general.html) by default. Backups: UNVERIFIED | [Persistent storage (localStorage, IndexedDB)](https://cryptpad.fr/pad/#/2/pad/view/GcNjAWmK6YDB3EO2IipRZ0fUe89j43Ryqeb4fjkjehE/), kept across visits; the policy says it is not used to track behaviour |
| **Formbricks Cloud** | Answers, including [partial ones](https://formbricks.com/docs/surveys/general-features/partial-submissions). With "Anonymize responses" on, no IP, country or device, but [screen size, timezone and locale are still captured](https://formbricks.com/docs/surveys/embedded-data/reserved-fields#anonymize-responses) | [Germany](https://formbricks.com/privacy-policy); request data, including IP addresses, passes through Cloudflare's global network | [Until you delete it](https://formbricks.com/privacy-policy); deleted data leaves backups within 90 days | On survey pages: UNVERIFIED. Offline mode [stores answers in IndexedDB](https://formbricks.com/docs/surveys/link-surveys/offline-support), only if you turn it on |
| **Google Forms** | Answers. Email only if you [turn on collection](https://support.google.com/docs/answer/2839588?hl=en). Google services also [collect IP address and unique identifiers](https://policies.google.com/privacy?hl=en) | [Servers around the world](https://policies.google.com/privacy?hl=en) | Account content is kept [until you remove it](https://policies.google.com/technologies/retention?hl=en). After deletion, removal generally takes about 2 months, and backups can last up to 6 months. Whether this covers single form responses: UNVERIFIED | Most people using Google services have [an NID or similar cookie](https://policies.google.com/technologies/cookies?hl=en), lasting 6 to 13 months. Which cookies a form page sets: UNVERIFIED |

## Checked against the rules

"Possible" means the owner can meet the rule by how the form is set up.

| Tool | 1. No tracking by the tool | 2. One record per code, answers only | 3. No contact details |
|---|---|---|---|
| **LimeSurvey Cloud** | **Met on its documentation, not tested:** only session and security cookies, provided "Set cookie to prevent repeated participation" stays off | Possible: ask for the code as a question and leave IP, referrer and timings off | Possible |
| **Tally** | **Not met:** Respondent ID in local storage | Possible: ask for the code, or pass it in the link as a [hidden field](https://tally.so/help/hidden-fields). Other automatic fields: UNVERIFIED | Possible |
| **CryptPad** | **Not met:** storage that lasts across visits | Possible: ask for the code as a question | Possible: [guests can respond](https://docs.cryptpad.org/en/user_guide/apps/form.html) without an account |
| **Formbricks Cloud** | **Not met:** Formbricks calls the fields it keeps [a browser fingerprint](https://formbricks.com/docs/surveys/embedded-data/reserved-fields#anonymize-responses) when combined | **Not met:** those extra fields are stored with each response | Possible |
| **Google Forms** | **Not met:** Google says the NID cookie [can be used to show ads](https://policies.google.com/technologies/cookies?hl=en) to signed-out users. Whether form pages do so: UNVERIFIED | Possible in the response sheet; what Google keeps separately is outside your control | Possible: keep email collection off, and "Limit to 1 response" off because it [requires sign-in](https://support.google.com/docs/answer/2839588?hl=en) |

## Points that affect the study

- **LimeSurvey:** use a typed participant code, not LimeSurvey access codes with "Anonymized responses" on. That setting [removes the link](https://www.limesurvey.org/manual/Set_up_an_anonymous_survey) between code and answers, so the two tests could not be paired. It also replaces the submission date, which helps check the 7-day gap.
- **CryptPad:** save the form in a registered account's drive, because of the 90-day inactivity rule. Only the original owner [can delete responses](https://docs.cryptpad.org/en/user_guide/apps/form.html), which matters for withdrawal requests.
- **Withdrawal with any tool:** delete the record in the tool and in every exported copy. The contact-to-code list is what lets you find the right record.

## Cost

| Tool | Published price |
|---|---|
| **LimeSurvey Cloud** | [Free sign-up; Basic is €34 a month](https://www.limesurvey.org/pricing) for 1,000 responses a month. The free plan allows [25 responses a month](https://www.limesurvey.org/manual/The_free_plan) across all surveys (checked 2026-12-26) |
| **Tally** | [Free, with unlimited submissions](https://tally.so/pricing) under fair use. Automatic deletion needs the Business plan |
| **CryptPad** | Free-account price and limits: UNVERIFIED. [Guests can respond](https://docs.cryptpad.org/en/user_guide/apps/form.html) without an account |
| **Formbricks Cloud** | UNVERIFIED: one page describes a [free Cloud plan](https://formbricks.com/open-source-form-builder), while the [pricing page](https://formbricks.com/pricing) lists only a free self-hosted edition and custom-priced plans |
| **Google Forms** | UNVERIFIED |

[LimeSurvey](https://www.limesurvey.org/manual/Data_protection) and [Formbricks](https://formbricks.com/pricing) can also be self-hosted. The owner would then control location and deletion, but would have to run and secure a server.

## Decision needed

**Which tool?** Record the choice and the reason in `analytics-decision.md` before any learner uses the form (P5-01).

## Before the form is used

- Ask the vendor about, or test, every UNVERIFIED cell that matters to the choice.
- Open the live form in a clean browser profile and check in devtools which cookies and storage it sets.
- Submit a test response, export it, and confirm it holds only the code, the answers and any dates you decided to keep.
- Delete the test response and confirm it is gone from the tool.
