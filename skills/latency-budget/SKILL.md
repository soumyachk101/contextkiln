---
name: latency-budget
description: Define and measure the time from a user action to a useful result. Use for a slow interaction, startup regression or performance budget that needs a reproducible test, not animation styling or generic speed claims.
---

# Time the wait the user can feel

Set the finish line first. A request completing, a spinner appearing and a usable result appearing are different events.

## Measurement contract

- **Interval:** define the trigger and the first observable success. Keep both timestamps on the same monotonic clock. If the tool only sees response time, label that narrower metric instead of calling it end to end.
- **Workload:** pin the build, input size, device or runner, cache state and relevant background load. Separate first runs from steady state. Use synthetic local data. Do not clear a real profile or load-test a live service.
- **Decision:** use the supplied budget and statistic. If none exists, report a baseline, not an invented pass threshold. Set the sampling plan before seeing results. Include failed and timed-out attempts in the record.

## Compare

1. Replay the same workload on each available version. Alternate baseline and candidate to expose drift. Keep setup outside the timed interval unless startup is part of the claim. Check that both produce the same correct result.
2. Preserve the samples and units. Report counts, median and range per condition. For a required percentile, name the calculation and whether the sample can support it. With a handful of observations, show the raw times rather than implying reliable tail behavior.
3. For a slow run, locate the largest wait on the critical path. Avoid adding overlapping spans. Name the smallest follow-up measurement that distinguishes two plausible causes. If instrumentation changes the experience, rerun without it before claiming an improvement.

## Handoff

State **met**, **missed** or **inconclusive** for the exact contract. Include replay steps, conditions, samples, correctness failures and limits. Without timing access, give an unrun plan with start and stop markers. Do not estimate milliseconds from code inspection.

## Example

Time from pressing Enter to the first selectable search result. A faster empty list is a failed check, not a speedup. Measure cached queries separately so repeated searches don't hide the initial wait.
