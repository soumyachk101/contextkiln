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
2. Preserve the samples and units. Report successful completions over attempts, median and range per condition. Keep timeouts and wrong results visible alongside the timings. A timeout gives a lower bound on the wait. Never substitute the cutoff for a completion time. For a requested percentile, name the method and whether the sample supports it.
3. For a slow run, locate the largest wait on the critical path. Avoid adding overlapping spans. Name the smallest follow-up measurement that distinguishes two plausible causes. If instrumentation changes the experience, rerun without it before claiming an improvement.

## Handoff

State **met**, **missed** or **inconclusive** for the exact contract. Include replay steps, conditions, samples, correctness failures and limits. Without timing access, give an unrun plan with start and stop markers. Do not estimate milliseconds from code inspection.

## Example

Use latency-budget. Measure from pressing Enter to the first selectable search result. Separate cold and cached runs. Report timeouts and failed searches alongside the timings.

Suppose three cold attempts give 240 ms, 280 ms and no result by 1,000 ms. Report two completions in three attempts, a 260 ms median among completions and one timeout. Inspect the result ID so an old selectable row cannot end the timer for a new query.
