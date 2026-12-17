---
name: flaky-test
description: Isolate an intermittent test or CI failure at one revision. Use when a retry passes or a test fails only in a suite, under parallelism, or with a particular seed. Separate a flaky assertion from a product race.
---

# Make the failure follow one condition

Save the first failing assertion and the relevant setup, not just the red job name. A green retry can mean the test order changed, a runner recovered or a real race took the other path.

## Set a small replay budget

1. Pin the revision, exact test filter, runtime, seed, worker count and preceding tests where available. Redact logs. Decide how many local attempts are affordable and what observation ends the experiment. Don't loop until green or consume shared CI runs.
2. In an isolated test workspace, compare the failing order with the target alone. Keep the seed and worker count fixed. Capture first-attempt results before automatic retries. Count setup errors and different assertions separately. If only the suite fails, shrink the predecessor list while preserving order and use a fresh process for each comparison.
3. Change a single suspect condition. For leaked state, compare A then B with B then A. Verify the actual order and whether they shared a worker or fixture. For concurrency, force both event orders with a controlled clock or barrier if possible. A longer timeout alone cannot establish a fix.
4. Check the product outcome independently of the test's wait condition. If the product never reaches the required state, report a possible product defect. If the assertion ran before the documented completion signal, identify that signal and keep a control where it never arrives.

## Output

Give **condition | matching failures / attempts | other errors | first divergence**. Keep observations separate from the suspected owner. If you only have logs, propose the next contrasting run. Don't disable tests, weaken assertions or claim that a short green streak proves stability.

## Example

Use flaky-test. This test passes alone and fails in the suite. Compare both orders with its predecessor. Stop after six local attempts and report the first difference.

B expects a new item to be first. A creates a row with a later timestamp. Run B alone, A then B, and B then A twice each with the same clock. Check whether B sees A's row before its own setup. If the test never ran in the intended order, mark that comparison inconclusive.
