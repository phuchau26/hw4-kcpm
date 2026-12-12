# Student demo plan — NOT RECORDED

Only execute against the isolated runtime after verifying database backups, correct DB path and credentials; setup and commands are documented in the project README. The backend may reseed its database on startup. No credential, OTP or personal data should be visible in the recording.

1. Introduce FR03/FR09/FR14, explain HW02 traceability, external JSON and one-worker isolation. Show `automation/tests/` and `test-data/`.
2. For the required end-to-end example, choose a single case with known fixture prerequisites and run it on Chromium, Firefox and WebKit sequentially using the existing report runner with fresh report directories. Outcomes may FAIL as recorded; explain the actual result honestly. A full suite may take longer and requires a prepared isolated SUT.
3. Open the generated HTML reports, show Run by student ID and ISO timestamps, and compare expected/actual. For FR03, use a masked screenshot/report instead of exposing OTP. For FR09 illustrate B-TC-001 percentage calculation; for FR14 show C-TC-009 and explain ID-based cleanup. Select relevant cases based on readiness; no execution has occurred as part of this plan.
4. Explain a concrete AI-generated code refinement with its historical diff, student instruction and AI implementation; for example `git show 9ebb5d7` and earlier pilot review. Do not claim student personally edited AI code without evidence.
5. Record at least five minutes in Vietnamese, include face-cam or `whoami` and `hostname` as required by the assignment, and review any personal details before sharing. Add actual unlisted URL only after genuine recording.

Checklist: [ ] isolated DB verified [ ] three browsers installed [ ] environment variables set privately [ ] cleanup verified [ ] reports inspected [ ] historical result not presented as new [ ] real voice/authorship [ ] student approval of content/privacy.
