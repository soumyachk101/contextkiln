---
name: change-review
description: Review an existing diff for focused correctness issues, contract regressions or unintended scope. Explain the triggering input and public impact; use for code review, not PR publishing, security exploit testing or release sign-off.
---

# Review the consequence, then the patch

Identify the base and candidate, including local edits in scope. Establish the intended behavior and supported inputs from the local tests, docs or request. If the base is unavailable, label concerns about the current behavior separately from confirmed regressions.

1. Read the changed condition and trace one caller in each direction: how values enter, and where the changed result is consumed. Check one neighboring caller that didn't change. Examples and tests can reveal assumptions not visible in the function signature.
2. Ask which input, event order, or prior state would take a different path. Follow it far enough to name the user-visible result, not just a theoretical “could be null”. Check that the path is reachable and the problem wasn't already present on the base.
3. Ask whether the new test could pass against the old behavior. If it replaces the changed function with a stub or only looks for a call, identify which expected output is still unchecked. Use ordinary synthetic examples in authorized tests.
4. Separate a demonstrable error from a risk needing evidence. If static analysis cannot settle it, attach one bounded unrun check and avoid an unsupported conclusion. Review only unless edits were requested.

## Output

Give confirmed findings in severity order using **location | trigger | actual versus expected result | minimal next step**. Anchor each finding to the changed line and name the affected caller. If you found no confirmed defect, say so and name meaningful tests that were not run. Do not approve, merge or post without authorization.

## Example

Use change-review. Review this sorting diff for behavior changes. For each finding show an input the caller can actually send, its expected order and the new order. Do not edit.

If the changed comparator sorts labels lexically, “Step 10” precedes “Step 2”. Verify the caller can supply both rows and the contract requires numeric positions. If the public view reorders rows by position before display, trace that path before reporting a visible regression.
