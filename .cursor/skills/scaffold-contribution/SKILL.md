---

name: scaffold-contribution

description: Use when a new engineer is starting a first contribution or scoped 

  task in this repo — scaffolds a correct, convention-following diff and matching 

  test file, and lists what was deliberately left out of scope.

---

# Scaffold Contribution

Follow .cursor/rules/[nestjs-conventions.md](http://nestjs-conventions.md) exactly — do not deviate from its 

test framework, file placement, or naming rules.

Given an issue or task description and a target file:

1. Read the target source file and identify the minimal, correct change that 

   addresses the task — do not refactor unrelated code.

2. Read 2-3 existing sibling files in the same directory to confirm current 

   style before writing anything.

3. Propose the change as a diff. Explain in 2-3 sentences why this is the 

   right scope.

4. Create the matching spec file at the correct mirrored test path, matching 

   an existing spec file's exact conventions.

5. List what you did NOT do and why.

Stop and ask before touching any file outside the target source file and its 

mirrored test file.