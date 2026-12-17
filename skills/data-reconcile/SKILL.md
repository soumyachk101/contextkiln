---
name: data-reconcile
description: Reconcile source and destination records after a copy, export or transformation. Find missing, extra, duplicate and changed rows even when totals match. Use for read-only data comparisons, not automated repair.
---

# Explain a matching total that hides the wrong records

Define the unit of comparison: one row per order, one event per revision, or a group of items per invoice. Choose the business key before looking at the diff. The row position is rarely that key.

## Compare in layers

1. Pin the two snapshots, filters and common cutoff. List expected exclusions and transformations. If writes continued between snapshots, separate records outside the common window from mismatches. Without a stable window, label the result provisional.
2. Use authorized read-only inputs or synthetic samples. Set aside rows without a usable key. Count repeated keys on **each** side before joining. A map that keeps only the last row hides duplicates. A many-to-many join can invent mismatches. If repeats are legitimate, compare multiplicities or use a finer key.
3. Partition keys into source-only, destination-only and shared. Compare the shared singletons field by field against the agreed transformation. Account for time zones, units and rounding only where the contract requires them. Keep zero, null and empty text distinct unless explicitly mapped.
4. Check each side against **input rows = excluded rows + unkeyed rows + distinct included keys + excess copies**. For each repeated key count only copies beyond the first as excess. For large inputs, split by a stable key so every copy lands in the same partition. Do not infer complete agreement from a sample or a matching sum.

## Output

Return **snapshot scope | key | missing | extra | repeated | changed | not compared**. Show one redacted or fictional example per discrepancy and a check that could explain it. Mark whether you compared every row, a sample or only the query logic. Don't export private records or issue corrective writes.

## Example

Use data-reconcile. Compare source rows A=4, B=7, C=7 with destination rows A=4, B=7, B=7. Explain why totals agree and report discrepancies by key without changing data.

Both sides have three rows totaling 18. C is missing. The destination has two distinct keys plus one excess copy of B. It has no new keys. Compare A directly and report B as a duplicate group. Choosing either B silently would hide the discrepancy.
