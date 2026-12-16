---
name: change-review
description: Review an existing diff for focused correctness issues, contract regressions or unintended scope. Explain the triggering input and public impact; use for code review, not PR publishing, security exploit testing or release sign-off.
---

# Review the consequence, then the patch

Establish the intended behavior and supported inputs from the local tests, docs or request. Review against that contract and noise-filter the diff; don't catalogue formatting preferences.

1. Read the changed condition and trace one caller in each direction: how values enter, and where the changed result is consumed. Check one neighboring caller that didn't change. Examples and tests can reveal assumptions not visible in the function signature.
2. Ask which input, event order, or prior state would take a different path. Follow it far enough to name the user-visible result, not just a theoretical “could be null”. Check that the path is reachable and the problem wasn't already present on the base.
3. Check the tests cover the new behavior without making a failing implementation pass. If a test shadows the changed function with a stub or only looks for a call, identify what expected output is still unchecked. Use ordinary synthetic examples in authorized tests.
4. Separate a demonstrable error from a risk needing evidence. If static analysis cannot settle it, attach one bounded unrun check and avoid an unsupported conclusion. Review only unless edits were requested.

## Output

Give confirmed findings in severity order: **location | trigger | actual versus expected result | minimal next step**. No confirmed bug? Say so and name meaningful tests that weren't run. Avoid withholding useful positive evidence, manufacturing nitpicks, or approving, merging, or posting without authorization.

## Example

A new sort compares display labels instead of numeric positions. Show two existing visible rows, “Step 2” and “Step 10”, and explain their reversed order. If labels cannot contain numbers on this surface, drop the claim instead of leaving it as a generic sorting warning.
