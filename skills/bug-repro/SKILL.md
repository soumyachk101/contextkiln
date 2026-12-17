---
name: bug-repro
description: Reproduce an ordinary UI or functional bug before a fix exists. Reduce the failing interaction to a small sequence and a passing neighbor. Use for a disappearing selection, stale state, or a wrong output, not for security testing or patch review.
---

# Find the one action that matters

Find the smallest difference between a failing run and a passing one. If you can only inspect code, use it to design a replay and mark it **not run**.

## Make a pair

1. Write the user's claim as **starting state → action → observable result**. Name the source of the expected behavior. If it is a preference or an assumption, label it. Separate what was reported from what you saw.
2. Use an authorized local build or disposable fixture with synthetic data. Pin the revision, environment and one visible check such as a field value, item ID or scroll position. Preserve the user's workspace. Do not send real messages or change live data.
3. Replay the original path. Then vary one condition, such as opening from a deep link, using the keyboard, or waiting for a response before navigating. Reset to the same starting state between attempts.
4. Remove one step or input at a time. Put it back if the symptom disappears. Confirm both cases from scratch. For timing bugs, record the order of events and the first visible divergence. Report failures per attempt for each order.

## Handoff

Give a numbered replay with expected and observed values, the one difference in the control, and any uncertainty. Say **not reproduced** only after completing the relevant steps without seeing the failure. If a step was blocked, name the step and the next observation needed. Leave code alone unless a fix was requested.

## Example

Use bug-repro. Search for tea and press Reset before the results arrive. Compare with a normal search. Show the shortest failing sequence without editing files.

Check the results list just after Reset and again when the response arrives. If it changes from empty to `tea`, record both observations. A normal search should still show `tea`.

For a disappearing query on Back, open item 7 with and without pressing Enter first. A query retained only after Enter narrows the difference to typed versus submitted state. The component responsible still needs investigation.
