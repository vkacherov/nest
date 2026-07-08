# Pre-Review Check

Review the current uncommitted changes (git diff) against 

.cursor/rules/nestjs-conventions.mdc. Do NOT fix anything yet — report only.

Check for, and report pass/fail on each:

1. **Test framework compliance** — does any new/modified spec file use 

   Jest syntax (jest.fn, expect().toBe, @nestjs/testing) instead of the 

   required Mocha + Chai + Sinon? This is the single most common mistake 

   a new contributor makes on this repo, since Jest is the more common 

   default elsewhere.

2. **Test coverage** — does every new/modified public method have a 

   corresponding test? Flag any method touched in the diff with zero 

   test reference.

3. **File placement** — does any new spec file's path exactly mirror its 

   source path under test/?

4. **Naming** — do describe() blocks match class/method names, do it() 

   strings start with "should"?

5. **Commit message format** (if a commit exists) — does it match 

   type(scope): imperative-subject, per [CONTRIBUTING.md](http://CONTRIBUTING.md)?

6. **Deprecated/legacy patterns** — any use of patterns this repo has 

   moved away from (e.g. old wildcard route syntax that this very PR 

   is about migrating away from — check the fix doesn't reintroduce it 

   elsewhere).

Output a short pass/fail table, then a plain-English summary usable by 

someone non-technical (PM/QA) describing what changed and what to 

double check before merge.