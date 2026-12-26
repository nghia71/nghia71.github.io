---
published: false
title: UAT — Thoa Mai, Toan To, Nam Phong Nguyen & Jason To
sitemap: false
robots: noindex
---

# Your test suite: Thoa Mai & Toan To, with Nam Phong Nguyen & Jason To

This page is yours alone. It uses two dedicated practice teams — `T-UAT-3` and `T-UAT-5` — that exist only for this test round and are completely separate from every other family's data, including every other tester's page linked from [Current Standings](./current-standings.md). Nothing you do here can affect a real student's record, and nothing another tester does can affect what you see here.

<div class="note" markdown="1">
**Why two teams.** You cover two different students at two different levels — Nam Phong Nguyen (Level 1) and Jason To (Level 3) — so this page is a chance to test the pipeline at two levels through the same coordinator, not just one.
</div>

## Who does what here

| Tag | Who | Account to use |
|---|---|---|
| **[Coordinator]** | You, wearing your regional-coordinator hat | `thoamai.nguyen84@gmail.com` |
| **[Student A]** | Nam Phong Nguyen (Level 1, team `T-UAT-3`) | `nphongleo@gmail.com` |
| **[Student B]** | Jason To (Level 3, team `T-UAT-5`) | `jasondbto@gmail.com` |
| **[Grader]** | Toan To | `tobatoan@gmail.com` |

<div class="note" markdown="1">
**A note on roles, in real life and in this test.** Coordinators are the only ones who ever open or edit the Master Registration and Regional Pacing spreadsheets -- club organizers get view-only access to both, and students/parents never touch either spreadsheet at all. That's why every `[Student A]`/`[Student B]` step below only ever uses the Test Paper Open/Submit Form (and, to see the paper itself, your own Google Drive) -- never the spreadsheets directly. If a student step ever seemed to need spreadsheet access to work, that would be a bug worth flagging.
</div>

## Before you start

<div class="note" markdown="1">
**Resetting `T-UAT-3`/`T-UAT-5` if you need to start over.** As the coordinator, signed in as `thoamai.nguyen84@gmail.com`, click **MCC Tools → Reset my test suite**. Since you have two teams under CoordinatorID `O-UAT-3`, it will ask you which one to reset — type `T-UAT-3` or `T-UAT-5`; typing anything else is refused, not silently ignored. Either way it puts that team back to the start of whichever chapter its last attempt was for — whether that attempt was stuck, failed, or even a genuine Pass. It's off by default for real-launch safety, so if you click it and see “Not available right now,” it just hasn't been turned on yet for this round — message Nghia. Otherwise, feel free to use it to reset either team as many times as you like while you work through the steps below.
</div>

## Part 1 — Coordinator: scheduling and watching a test happen

<div class="tc-step">
<div class="tc-step-text">
<strong>1. [Coordinator]</strong> Open the <a href="https://docs.google.com/spreadsheets/d/13byGPiBQW00egpC2GIZenAsKhMCS7qbCykZSUtbE7jk/edit?usp=sharing">Master Registration Spreadsheet</a>, <code>Teams</code> tab, and find <code>T-UAT-3</code> and <code>T-UAT-5</code>.<br>
<em>What you should see:</em> both <code>Active=TRUE</code>, both <code>CoordinatorID=O-UAT-3</code> — <code>T-UAT-3</code> Level 1 with Nam Phong Nguyen, <code>T-UAT-5</code> Level 3 with Jason To.
</div>
</div>

<div class="tc-step">
<div class="tc-step-text">
<strong>2. [Coordinator]</strong> Click <strong>MCC Tools → Check my data</strong>.<br>
<em>What you should see:</em> a "Done" dialog, then a <code>Data Check</code> tab report — should read clean for anything involving <code>T-UAT-3</code>/<code>T-UAT-5</code>.
</div>
</div>

<div class="tc-step">
<div class="tc-step-text">
<strong>3. [Coordinator]</strong> Open the <a href="https://docs.google.com/spreadsheets/d/1BsRd05S7tK1lnr83vxidwDA87qAd1NWEMTFKvDfRkDg/edit?usp=sharing">Regional Pacing Spreadsheet</a>, <code>FR</code> tab, and find both teams' rows.<br>
<em>What you should see:</em> a <code>NextExamDate</code> already set for each. This is the row you'll normally edit to change pace or schedule the next test — nothing to change for this round.
</div>
</div>

## Part 2 — Students: taking the test

<div class="tc-step">
<div class="tc-step-text">
<strong>4. [Student A]</strong> Sign in as <code>nphongleo@gmail.com</code>, open the <a href="https://docs.google.com/forms/d/e/1FAIpQLSdrDdmflJ9K6IR7BCAlTU_7ziffSilCjkywuVJT_MoEoDFPGg/viewform">Test Paper Open/Submit Form</a> (the same permanent link every real family uses), and choose <strong>"I'm ready to open my test paper,"</strong> then later <strong>"Submit my solution"</strong> with any PDF.<br>
<em>What you should see:</em> a generic confirmation each time; on <code>T-UAT-3</code>'s <code>Exams</code> row, <code>StartedUTC</code>/<code>Deadline</code> then <code>SubmissionFileLink</code>/<code>SubmittedUTC</code> fill in, in order.
</div>
</div>

<div class="tc-step">
<div class="tc-step-text">
<strong>5. [Student B]</strong> Sign in as <code>jasondbto@gmail.com</code>, do the same on the same form.<br>
<em>What you should see:</em> the same generic confirmations; this time it's <code>T-UAT-5</code>'s <code>Exams</code> row that fills in — a Level 3 paper this time, not Level 1, so this checks the system hands out the right paper for the right team.
</div>
</div>

<div class="tc-step">
<div class="tc-step-text">
<strong>6. [Coordinator]</strong> Check both rows on the <a href="https://docs.google.com/spreadsheets/d/1m_CzWRfQxUt7puw1mVBqAZCpm1zvYDrxievSJXKGGFI/edit?usp=sharing">Public Roster</a>'s <code>Exams</code> tab -- a different spreadsheet from Master Registration and Regional Pacing above.<br>
<em>What you should see:</em> both show "Submitted on time," each pointing at its own submission file — not mixed up with each other.
</div>
</div>

## Part 3 — Grading: Toan joins in

<div class="note" markdown="1">
**Why this part exists.** A test isn't really finished until it's graded and the family can see the result -- so this round follows both submissions all the way through Toan To grading them, not just up to the point where they're sitting in a queue.
</div>

<div class="tc-step">
<div class="tc-step-text">
<strong>7. [Grader]</strong> Toan, signed into <code>tobatoan@gmail.com</code>, on the Master Registration Spreadsheet clicks <strong>MCC Tools → Grader tools → Open this week's grading spreadsheet</strong>.<br>
<em>What you should see (Toan):</em> a dialog with this week's "MCC Grading" spreadsheet and its link. Opening it shows one row for each submission -- <code>TeamID</code> <code>T-UAT-3</code> and <code>T-UAT-5</code> -- with <code>Score</code>/<code>Comments</code>/<code>Done</code> still blank on both.
</div>
</div>

<div class="tc-step">
<div class="tc-step-text">
<strong>8. [Grader]</strong> For each row, Toan opens the submitted file, fills in a <code>Score</code> of 51 or higher (a Pass), writes something in <code>Comments</code>, fills <code>GradedBy</code>, and checks <code>Done</code>.<br>
<em>What you should see (Toan):</em> both rows save normally, the same as typing into any spreadsheet.
</div>
</div>

<div class="tc-step">
<div class="tc-step-text">
<strong>9. [Grader]</strong> Toan clicks <strong>MCC Tools → Grader tools → Pull weekly grading</strong> once.<br>
<em>What you should see (Toan):</em> a confirmation naming 2 rows graded and written back -- one pull, both teams.
</div>
</div>

<div class="tc-step">
<div class="tc-step-text">
<strong>10. [Coordinator]</strong> Check both <code>Exams</code> rows one more time, then both Regional Pacing rows.<br>
<em>What you should see:</em> <code>Score</code>, <code>Result</code> ("Pass"), <code>GradedUTC</code>, <code>GradedBy</code>, and Toan's comment are filled in on both -- each pointing at its own submission and its own comment, never mixed up with the other -- and both <code>NextChapter</code>s have moved forward by one.
</div>
</div>

## Part 4 — A team that fails three times in a row

<div class="note" markdown="1">
**The situation.** The system shouldn't keep retrying a struggling team forever -- it needs to stop at a defined limit (three attempts) and hand the decision back to you, rather than looping endlessly or quietly giving up. This one uses `T-UAT-3` (Nam Phong Nguyen) -- `T-UAT-5` is untouched by this part.
</div>

**Before you start:** reset `T-UAT-3`, then have Nam Phong Nguyen start and submit as in Part 2, and have Toan grade it a Fail (under 51) -- twice more, so `T-UAT-3` reaches Attempt 3. One thing to expect: since Part 3's Pass just advanced `T-UAT-3` to the next chapter, "Reset my test suite" starts you fresh at *that* chapter now, not back at Chapter 1 -- that's expected, not a bug, and it means this part exercises a different chapter's paper than Part 1 did.

**One extra manual step each retake, and it's not a bug either:** the moment Toan grades a Fail, the system immediately schedules the retake's `Exams` row itself -- but dated a week out (the normal weekly cadence, same as any real retake), not today. So before Nam Phong Nguyen can actually open that retake, hand-edit that fresh row's `ExamDate` (Public Roster, `Exams` tab -- not Regional Pacing's `NextExamDate`, a different field) back to today. Do this once after each Fail, for both the Attempt 2 and the Attempt 3 retake. If "start" produces the form's generic confirmation but nothing on the `Exams` row ever fills in, this is the first thing to check -- same underlying cause as Test 11's stuck-date case, just on the `Exams` row instead of Regional Pacing.

<div class="tc-step">
<div class="tc-step-text">
<strong>11. [Grader]</strong> Toan grades the Attempt 3 session as a Fail too, the same steps as always.<br>
<em>What you should see:</em> grading itself completes exactly as normal -- nothing about it looks different from grading a Pass. The retry limit only shows up in the next step.
</div>
</div>

<div class="tc-step">
<div class="tc-step-text">
<strong>12. [Coordinator]</strong> Check <code>T-UAT-3</code>'s <code>Exams</code> history, then its Regional Pacing row.<br>
<em>What you should see:</em> Result: Fail on the Attempt 3 row, no Attempt 4 row created automatically, and the next-chapter number still unchanged. The status message now reads something like "...This chapter needs your coordinator's decision" -- a real judgment call for you now (repeat the chapter, move on anyway, or whatever fits Nam's family), not something the system should guess at.
</div>
</div>

## Part 5 — A team on break, and making sure resets stay in their own lane

<div class="note" markdown="1">
**The situation.** Deactivating a team -- a family taking a break, or a team disbanding -- should actually stop new tests from being scheduled for them, without anyone needing to also delete their data. This one uses `T-UAT-5` (Jason To) -- `T-UAT-3` is untouched by this part.
</div>

<div class="tc-step">
<div class="tc-step-text">
<strong>13. [Coordinator]</strong> On the <code>Teams</code> tab, set <code>T-UAT-5</code>'s <code>Active</code> column to <code>FALSE</code>, then click <strong>MCC Tools → Coordinator tools → Lock in changed exam dates</strong>.<br>
<em>What you should see:</em> <code>T-UAT-5</code> gets no new session and its Regional Pacing row is left completely untouched.
</div>
</div>

<div class="tc-step">
<div class="tc-step-text">
<strong>14. [Coordinator]</strong> Set <code>Active</code> back to <code>TRUE</code> and click the same menu item again.<br>
<em>What you should see:</em> now it schedules normally, exactly as before.
</div>
</div>

<div class="tc-step">
<div class="tc-step-text">
<strong>15. [Coordinator]</strong> One more thing worth checking, since you're the one coordinator here with two teams: click <strong>MCC Tools → Coordinator tools → Reset my test suite</strong>, and reset just <code>T-UAT-3</code>.<br>
<em>Why it matters:</em> this is the whole safety property the reset button exists for -- resetting one of your teams must never touch your other one.<br>
<em>What you should see:</em> <code>T-UAT-3</code> resets as expected; <code>T-UAT-5</code>'s Regional Pacing row and Exams history are completely unchanged.
</div>
</div>

<div class="note" markdown="1">
**Conventions used above.** What **[Coordinator]**/**[Student A]**/**[Student B]**/**[Grader]** mean, and how "Reset my test suite" works, are explained once in ["For a new coordinator"](./current-standings.md#for-a-new-coordinator) and ["For a new grader"](./current-standings.md#for-a-new-grader) on Current Standings; nothing on this page repeats it.
</div>

