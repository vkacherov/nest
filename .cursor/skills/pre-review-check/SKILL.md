---

name: pre-review-check

description: Use when a diff or commit is ready for review, before opening a 

  PR — checks it against repo conventions and runs the real build, test, and 

  lint gates, then produces a plain-English summary for non-engineers.

---

# Pre-Review Check

Review the current diff/commit against .cursor/rules/[nestjs-conventions.md](http://nestjs-conventions.md) 

for: test framework compliance, test coverage, file placement, naming, 

commit message format, deprecated patterns.

Then run `scripts/verify.sh` to check the change against the real build, 

test, and lint gates — do not rely on convention-reasoning alone to claim 

this passes CI.

Report a pass/fail table for both the convention checks and the script's 

real results, then a plain-English summary for PM/QA: what changed, what 

didn't, what to double-check before merge.