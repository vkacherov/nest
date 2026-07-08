# Scaffold Contribution

You are scaffolding a first contribution to this repo. Follow 

.cursor/rules/nestjs-conventions.md exactly — do not deviate from its 

test framework, file placement, or naming rules.

Given:

- Issue: {issue_url_or_description}

- Target file: {source_file_path}

Do the following, in order:

1. Read the target source file and identify the minimal, correct change 

   that addresses the issue as described — do not refactor unrelated code.

2. Read 2-3 existing sibling files in the same directory to confirm you're 

   matching current style exactly (not just the conventions file summary).

3. Propose the source code change as a diff. Explain in 2-3 sentences why 

   this is the right scope (not more, not less).

4. Create the matching spec file at the correct mirrored test path, using 

   the exact test runner/assertion/mocking libraries specified in the 

   conventions file — verify this against an existing spec file in the 

   same test subfolder before writing, don't assume.

5. List what you did NOT do and why (e.g. "did not touch call sites in 

   express-adapter.ts because that's out of scope for this fix").

Stop and ask before touching any file outside the target source file and 

its mirrored test file.