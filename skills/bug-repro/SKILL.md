---
name: bug-repro
description: Reproduce an ordinary UI or functional bug before a fix exists. Reduce the failing interaction to a small sequence and a passing neighbor. Use for a disappearing selection, stale state, or a wrong output, not for security testing or patch review.
---

# Find the one action that matters

A good reproduction can explain why two people following the same report see different things. The goal is a repeatable observation, not a fix.

## Make a pair

1. Write the user's claim as **starting state → action → observable result**. Name the source of the expected behavior. If it is a preference or an assumption, label it. Separate what was reported from what you saw.
2. Use an authorized local build or disposable fixture with synthetic data. Pin the revision, environment and one visible check such as a field value, item ID or scroll position. Preserve the user's workspace. Do not send real messages or change live data.
3. Replay the original path. Then change just one condition: open from a deep link instead of the list, switch pointer to keyboard, or wait for a response before navigating. Reset to the same starting state between attempts. Look for the nearest case that works.
4. Remove one step or input at a time. Put it back if the symptom disappears. Confirm the final failing and passing cases from scratch. If timing matters, record event order and failures per attempt; a delay that hides a race is not a fix.

## Handoff

Give a numbered replay with expected and observed values, the one difference in the control, and any uncertainty. Say **not reproduced** if the check never fails. Without a runner, give an **unrun recipe** and the first observation that could distinguish the explanations. Leave code alone unless a fix was requested.

## Example

Search for `tea`, open item 7, then go Back. If the field is blank, repeat with the same item but press Enter before opening it. A retained query only on the second path points to a difference between typed and submitted state. It does not prove which component lost the value.
