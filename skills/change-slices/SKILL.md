---
name: change-slices
description: Break a chosen feature or bug fix into small, independently checkable changes and implement them test-first when asked. Use for scoping or building a known behavior, not rewriting a prompt or comparing designs.
---

# Change slices

Start with a result someone can observe. A folder or a technical layer is rarely a useful stopping point.

1. **Draw the boundary.** Read the request, the affected entry point and its nearest tests. State what should change and one nearby behavior that must stay the same. Resolve competing outcomes before editing. Treat a planning request as read-only.
2. **Pick the smallest demonstration.** Write one concrete input, action and expected result. Follow it through only the code needed to deliver that result. If it cannot be tried without the next slice, combine them or narrow the first. Keep one slice when one is enough.
3. **Order by dependency.** For each slice give the demonstration, what stays unchanged, and any prerequisite by name. Start with a runnable path that settles the biggest uncertainty. Defer optional cleanup and unrelated cases. A user should be able to stop after any completed slice without a broken intermediate state.
4. **When asked to implement**, protect existing edits. Check one behavior through the public interface before changing production code. Confirm the check fails for the predicted reason. If it already passes, revisit the example. Make the smallest working change, then rerun that check and the unchanged case.
5. **Recheck the stopping point.** Run the earlier checks after adding each slice. If an earlier result changes, identify the new dependency before continuing. Report which slices work on their own.

## Handoff

For each slice report **outcome | depends on | how to check | result**. Give actual commands or manual actions. Separate planned work from observed results. Without source access, avoid guessed paths. Without a runner, provide an unexecuted test or manual recipe marked **not run**. Do not publish tickets, commit, push or merge by default.

## Example

Use change-slices. Plan how to remember a reading position per document and let me clear one. Give an independent check for each step and leave the code unchanged.

- **Resume one document.** Close A on page 8 and reopen it. Expect page 8. A new document B must still open on page 1.
- **Forget one position.** Once resume works, save A on page 8 and B on page 4. Clear A, then reopen both. Expect A on page 1 and B on page 4.

Include storage in the first change so a reader can try it. Leave cross-device sync out.
