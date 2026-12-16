---
name: api-transition
description: Plan a backward-compatible API, event or configuration change across old and new callers. Use for field renames, new defaults, mixed-version rollouts and rollback checks, not a generic refactor.
---

# Map the overlap between versions

A change is not ready just because the new client works with the new server. Identify what can be upgraded or rolled back independently. Include stored records, queues and cached values when they can outlive a deployment.

## Trace the contract

1. Identify one real writer and reader on each supported side. Pin the exchanged shape, defaults, error behavior and the difference between absent, null and zero. Use synthetic examples. Separate documented promises from behavior inferred from code.
2. Build a small grid: old writer → old reader, old → new, new → old, new → new. For each supported path, show one payload, the value a consumer observes, and the test that would prove it. If a path cannot occur, give the rollout constraint. Do not assume independent clients all update together.
3. Find a safe order. Prefer an additive transition with a clear source of truth. Specify what happens if both fields appear and disagree. Check that old clients do not discard an unknown field when saving. Avoid silent data loss during a read-modify-write cycle.
4. Identify the last reversible step. Replay a candidate write followed by an old read against disposable fixtures. State what would stop rollout, how to return to a compatible state and what evidence permits retirement of the old format. Never migrate live data, publish packages or deploy as part of a review.

## Output

Give the compatibility grid, recommended order, one rollback test and the unresolved decisions. Without both versions, mark missing paths **not run**. If a compatibility requirement is impossible without coordination, explain why before proposing edits.

## Example

Rename `limit` to `pageSize`. The new reader must still understand `{"limit":0}` if zero means “no results.” A truthy fallback can silently turn zero into a default. Before changing writers, check what an older reader does with `{"pageSize":0}` and decide which value wins if both are sent.
