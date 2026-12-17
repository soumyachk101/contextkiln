---
name: test-matrix
description: Select regression cases for a behavior with several input boundaries or state transitions. Use when a giant combinations table hides the important edge cases, or a reviewer asks what coverage is missing.
---

# Cut a test matrix down to the cases that earn their place

Start with the observable rule. “Disabled when empty” needs a definition of empty and a place to observe disabled. Use the public behavior or a documented contract, not the implementation's current branch, to derive the expected result.

## Build the smallest useful set

1. List only dimensions that can change the answer. Split values into classes. For a threshold, try the nearest representable value below it, at it and above it. For state, include the action that entered it. Do not silently treat missing, zero and empty as equivalent.
2. Start with a normal passing case. Vary one dimension at a time. Add an interaction where two individually harmless inputs can break a rule together, such as a late response after a reset. Include the opposite event order if it should behave differently.
3. For each row name a plausible mistake that only that row, or a defined subset, would catch. Remove equivalent rows if no distinct risk is lost. Mark impossible combinations with the constraint that rules them out. Never call a hand-picked set exhaustive or pairwise-complete without checking it.
4. Choose the lowest test layer that can see the failure. Assert a visible outcome, not a private helper call. For races, resolve a controlled promise or clock rather than sleeping. Only implement tests when asked, in the existing test style.

## Output

Return **setup | action | expected | risk | layer | status**. Link a row to an existing test only if it checks that outcome. Distinguish missing coverage from an existing test you could not run. If the rule is unclear, give one input with competing outcomes and ask which is right.

## Example

Use test-matrix. Choose the smallest set of cases for stale search results after Reset or a newer query. Give the expected list and the mistake each case catches.

- **Reset while pending.** Start `tea`, reset, then complete `tea`. Expect an empty list. Clearing only the current results misses this case.
- **Two requests.** Start `tea`, then `coffee`. Finish `coffee` first. The list must still show `coffee` when `tea` arrives. A guard that works only on Reset misses this case.
- **Normal search.** Finish `tea` without interruption. Expect `tea`. Discarding every response would also leave the list empty after Reset.
