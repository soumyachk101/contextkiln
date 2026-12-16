---
name: data-reconcile
description: Reconcile source and destination records after a copy, export or transformation. Find missing, extra, duplicate and changed rows even when totals match. Use for read-only data comparisons, not automated repair.
---

# Explain a matching total that hides the wrong records

Define the unit of comparison: one row per order, one event per revision, or a group of items per invoice. Choose the business key before looking at the diff. The row position is rarely that key.

## Compare in layers

1. Pin the two snapshots, filters and common cutoff. List expected exclusions and transformations. If writes continued between snapshots, separate records outside the common window from mismatches. Without a stable window, label the result provisional.
2. Use authorized read-only inputs or synthetic samples. Count absent and repeated keys on **each** side before joining. A map that keeps only the last row hides duplicates; a many-to-many join can invent mismatches. If repeats are legitimate, compare multiplicities or use a finer key.
3. Partition keys into source-only, destination-only and shared. Compare the shared singletons field by field against the agreed transformation. Account for time zones, units and rounding only where the contract requires them. Keep zero, null and empty text distinct unless explicitly mapped.
4. Cross-check the counts against the original rows. Report duplicate groups separately from excess copies. For large inputs, compare counts by stable partitions and drill into a mismatch. Don't call an entire partition identical from a sample or a matching sum.

## Output

Return **snapshot scope | key | missing | extra | repeated | changed | not compared**. Show one redacted or fictional example per discrepancy and a check that could explain it. Mark whether you compared every row, a sample or only the query logic. Don't export private records or issue corrective writes.

## Example

Source rows are `A:4, B:7, C:7`; the copy holds `A:4, B:7, B:7`. Both sides have three rows totaling 18. C is missing, B has one excess copy and there are no new keys. A dictionary comparison alone would lose the second B.
