---
name: backfill-replay
description: Test a batch migration or database backfill across interruption and restart. Use for cursor pagination, checkpoint ordering and idempotent retries when rows might be skipped or applied twice.
---

# Stop between the write and the checkpoint

Take a finite set of synthetic records. Define what counts as one completed effect per key, including any secondary records the job is meant to produce. A cursor at the end of the table is not proof that every row was processed.

## Replay the dangerous boundary

1. Trace the selection predicate, ordering, page size, write and checkpoint. Does updating a row remove it from the next query? Is the sort key immutable and unique, or does a page need a tie-breaker? State the cutoff for new arrivals.
2. Use only a disposable local store with fake downstream effects. Pick a page size smaller than the fixture, leave a short final page and put tied sort values across a boundary if supported. Run uninterrupted and compare the final keys and values to an independently specified expectation.
3. Reset the fixture. Interrupt immediately after a durable batch write but before progress is saved. Discard in-memory state and resume only from durable effects and the saved checkpoint. If progress can advance first, test a stop before the corresponding write. If both changes share one transaction, test rollback before commit and loss of acknowledgment after commit instead.
4. Repeat the finished job once. Compare missing keys, duplicate effects and changed values, not just the number of attempted writes. A repeated assignment can be harmless even if a repeated increment is not. Stop on the first unexplained divergence and preserve the synthetic trace.

## Output

Give **boundary | durable effects | saved cursor | result after restart** and the smallest failing page. Distinguish a memory simulation from actual persistence tests. Without a safe runner, return a proposed interruption schedule only. Do not run a live migration.

## Example

Use backfill-replay. Simulate five IDs in batches of two. Stop between a write and its checkpoint. Compare the restart with a clean run and report skipped or repeated IDs.

- **Shrinking list.** Finish IDs 1 and 2. Offset two over the remaining set returns 5, skipping 3 and 4. With immutable IDs, continuing after ID 2 returns 3 and 4 first.
- **Restart.** If the first batch was written but its checkpoint was lost, the next attempt can revisit IDs 1 and 2. Count each durable effect. A second attempt is harmless only if the intended effect still occurs once.
- **Completion.** Compare the uninterrupted, restarted and repeated runs. Include ID 5 on the final partial page.
