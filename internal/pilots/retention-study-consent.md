---
id: retention-study-consent
title: Retention Study Consent Wording (Draft)
sidebar_label: Retention Study Consent
description: AI-drafted information sheet, consent questions and withdrawal wording for the FR-15 self-paced retention study. Not approved until a human signs it off.
tags: [pilot, retention, fr-15]
---

## Retention Study Consent Wording (Draft)

**Status:** AI draft, **NOT APPROVED** (P5-01, #530). A human must approve this wording before anyone is recruited `[HUMAN-REQUIRED]`. It follows `retention-study-protocol.md` and the form-tool rules in `docs/product/analytics-decision.md`. It is not legal advice.

Replace `[YOUR NAME]`, `[CONTACT]`, `[MINUTES]`, `[COUNTRY]`, `[BACKUP PERIOD]`, `[WITHDRAWAL DATE]` and `[DELETION DATE]` before use.

## 1. Information sheet (give before the learner agrees)

**You're invited to take part in a small study.** We want to know how much people remember from a free online learning path, at least a week after they finish it. Please read this first, and ask [CONTACT] anything you like.

**Who can take part.** Adults aged 18 or over who live in the United States. You don't need any background.

**What you'll do**

1. Answer a short quiz before you start (14 questions, about [MINUTES] minutes).
2. Work through the Clear Thinking path on your own, at your own pace. It has seven modules and usually takes 10 to 20 weeks.
3. Tell us when you finish. We'll send you one reminder 7 days later.
4. Answer a second quiz (14 questions, about [MINUTES] minutes) and a short survey about how useful and comfortable you found the path.

**The quizzes test the learning path, not you.** A low score is as useful to us as a high one. This is not a course grade, an assessment of your ability, therapy or a diagnosis.

**It's your choice.** You can skip a question, take a break, or leave at any time without giving a reason. The learning path stays free and open to you whatever you decide.

**What might feel uncomfortable.** The path invites you to look at your beliefs and at the people and groups you trust. Some people find that unsettling. You can stop at any point. If you need support, the site's Crisis Resources page lists services, and in an emergency you should call your local emergency number. We don't monitor your answers and can't provide crisis support.

**What you might gain.** You may learn something useful, but we can't promise that. What we find will help us improve the path.

**What we record**

- Your quiz and survey answers, which learning path you chose, and the date you finished it.
- The date and time you start, change and submit each form. This helps us check that at least 7 days have passed.
- A random participant code, which you type into each form so we can match your two quizzes.

**What we ask you to leave out.** Please don't put your name, email address or anything else that identifies you, or anyone else, in a form.

**Your contact details.** [YOUR NAME] keeps your contact details and your code in a separate encrypted file on their own computer. We use it only to send your reminder and to find your answers if you ask us to delete them. This means your answers are kept confidential, but they are not fully anonymous while that file exists.

**Where your answers are kept.** The forms run on LimeSurvey, an online survey service, on servers in [COUNTRY]. It uses only the cookies needed to run the form. We have turned off its options to save your IP address, the page you came from and the time you spend on each page.

**What stays on your device.** Your progress, review answers and reflections on the learning site stay in your browser. We can't see them.

**What we publish.** Only group results, such as averages. We won't publish your individual answers or quote what you write, and we leave out results for any group smaller than five people.

**How long we keep it.** We delete the contact list and individual answers by [DELETION DATE]. The survey service may hold backup copies for up to [BACKUP PERIOD] after that.

**If you change your mind.** Send your code to [CONTACT] by [WITHDRAWAL DATE] and ask us to delete your data. We'll delete your answers, any copies we made and your contact details. After that date we'll still delete any individual answers we hold, but we can't remove them from group results we have already calculated.

**Questions or concerns:** [YOUR NAME], [CONTACT]

## 2. Consent questions (first page of the first form)

Every box starts unticked. Someone who doesn't tick all the boxes can't continue to the quiz.

- [ ] I am 18 or over.
- [ ] I live in the United States.
- [ ] I have read the information sheet and had the chance to ask questions.
- [ ] I understand that taking part is my choice, and that I can stop at any time without giving a reason.
- [ ] I understand that my answers and the date and time of each form are recorded under a code, and that my contact details are kept separately.
- [ ] I agree to take part in this study.

Participant code: ______

## 3. Reminder at the start of the second form

> You agreed to take part in this study when you answered the first quiz. Taking part is still your choice, and you can stop at any time. As before, we record your answers and the date and time under your code. Please don't include your name or anything that identifies you.
>
> - [ ] I'm happy to continue.

## 4. Reply when someone withdraws

> Thank you for letting us know. We have deleted your answers, any copies we made and your contact details. The survey service may hold backup copies for up to [BACKUP PERIOD]. You don't need to do anything else, and the learning path is still open to you.

Send it only after the deletion is done. If the request comes after [WITHDRAWAL DATE], say what was deleted and what is already part of the group results.

## 5. To settle before approval

**Settled by the Product Owner, 2026-12-26** ([decisions](https://github.com/paruff/integral-education/issues/530#issuecomment-8089073949)):

- [x] **Participants.** Adults living in the United States only.
- [x] **Withdrawal and deletion dates.** `[WITHDRAWAL DATE]` is 25 weeks after the last person joins: 20 for the path, 1 before the second quiz and 4 spare. `[DELETION DATE]` is 12 weeks after that. Work out both calendar dates before recruiting, and let no one join after the date they are based on.
- [x] **Consent record.** The ticks stored with the code are enough. Keep a dated copy of the exact sheet used.
- [x] **Contact details.** The Product Owner holds the list in an encrypted file on their own computer, not synced to a cloud service.

**Still open. No one is recruited until all of these are done:**

- [ ] **Ethics review.** The Product Owner will get outside advice on whether the study needs one.
- [ ] **State privacy law.** Check whether the law in participants' states requires more in this sheet.
- [ ] **LimeSurvey plan and country.** The free plan does not fit a study of 20–40 people (see `docs/product/analytics-decision.md` § Study test form). Choose the plan, then fill `[COUNTRY]`.
- [ ] **Backup period.** How long LimeSurvey keeps backups of deleted responses is UNVERIFIED. Ask LimeSurvey; don't fill `[BACKUP PERIOD]` with a guess.
- [ ] **Test run.** Time both quizzes to fill `[MINUTES]`, and check that the live form's settings match what the sheet promises.
- [ ] **Names and contact.** Fill `[YOUR NAME]` and `[CONTACT]`.

Approved by: ______________________  Date: ________
