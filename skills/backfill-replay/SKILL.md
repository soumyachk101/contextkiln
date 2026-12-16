---
name: backfill-replay
description: Test a batch migration or database backfill across interruption and restart. Use for cursor pagination, checkpoint ordering and idempotent retries when rows might be skipped or applied twice.
---

# Stop between the write and the checkpoint

Take a finite set of synthetic records. Define what counts as one completed effect per key, including any secondary records the job is meant to produce. A cursor at the end of the table is not proof that every row was processed.

## Replay the dangerous boundary

1. Trace the selection predicate, ordering, page size, write and checkpoint. Does updating a row remove it from the next query? Is the sort key immutable and unique, or does a page need a tie-breaker? State the cutoff for new arrivals.
2. Use only a disposable local store with fake downstream effects. Pick a page size smaller than the fixture, leave a short final page and put tied sort values across a boundary if supported. Run uninterrupted and compare the final keys and values to an independently specified expectation.
3. Reset the fixture. Interrupt immediately after a durable batch write but before progress is saved, then restart from the persisted checkpoint. If both changes share one transaction, test rollback before commit and loss of acknowledgment after commit instead. Don't invent a crash window the storage layer rules out.
4. Repeat the finished job once. Compare missing keys, duplicate effects and changed values, not just the number of attempted writes. A repeated assignment can be harmless even if a repeated increment is not. Stop on the first unexplained divergence and preserve the synthetic trace.

## Output

Give **boundary | durable effects | saved cursor | result after restart** and the smallest failing page. Distinguish a memory simulation from actual persistence tests. Without a safe runner, return a proposed interruption schedule only. Do not run a live migration.

## Example

Pending IDs are `1, 2, 3, 4, 5`. Finish the first two. Asking for offset two of the remaining set skips 3 and 4. With fixed input and immutable IDs, continuing after the last completed ID visits 3 and 4 next. Verify the last partial page as well.
