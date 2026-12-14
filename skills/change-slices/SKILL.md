---
name: change-slices
description: Break a chosen feature or bug fix into small, independently checkable changes and implement them test-first when asked. Use for scoping or building a known behavior, not rewriting a prompt or comparing designs.
---

# Change slices

Start with a result someone can observe. A folder or a technical layer is rarely a useful stopping point.

1. **Draw the boundary.** Read the request, the affected entry point and its nearest tests. State what should change and one nearby behavior that must stay the same. Resolve competing outcomes before editing. Treat a planning request as read-only.
2. **Pick the smallest demonstration.** Write one concrete input, action and expected result. Follow it through only the code needed to deliver that result. If it cannot be tried without the next slice, combine them or narrow the first. Keep one slice when one is enough.
3. **Order by dependency.** For each slice give the demonstration, what stays unchanged, and any prerequisite by name. Start with a runnable path that settles the biggest uncertainty. Defer optional cleanup and unrelated cases. A user should be able to stop after any completed slice without a broken intermediate state.
4. **When asked to implement**, protect existing edits. Check one behavior through the public interface before changing production code. Confirm the check fails for the predicted reason, not a missing dependency. If it already passes, revisit the example instead of forcing a failure. Make the smallest working change, rerun that check and the unchanged case, then tidy only what the change touched. Repeat within the agreed scope.

## Handoff

For each slice report **outcome | depends on | how to check | result**. Give actual commands or manual actions. Separate planned work from observed results. Without source access, avoid guessed paths. Without a runner, provide an unexecuted test or manual recipe marked **not run**. Do not publish tickets, commit, push or merge by default.

## Example

“Remember the reading position in each document and let me clear it.”

- **Resume one document** (independent): close A on page 8 and reopen it. Expect page 8. A new document B must still open on page 1.
- **Forget one position** (needs resume): save B on page 4, clear A, then reopen both. Expect A on page 1 and B on page 4.

A storage-only task has no reading experience to try. Include storage in the first change; leave cross-device sync out.
