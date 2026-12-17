---
name: prototypes
description: Build isolated, runnable prototypes to compare design or engineering alternatives. Test working variations against the same task, inputs and failure case.
---

# Prototypes

Choose one unresolved decision. If the request already specifies one fix, keep the work scoped to that fix.

1. **Set a fair test.** State the task, the most important constraint, a common starting state, and what counts as success. Inspect the existing behavior first. Record the starting revision and modified files when using Git.
2. **Choose alternatives.** Honor the requested count. Otherwise start with two distinct mechanisms. Predict where each should win and what would disprove that prediction. Vary styling alone only when styling is the decision.
3. **Isolate each build.** Use fresh scratch directories outside the checkout, a disposable copy of the relevant component, or an existing isolated preview environment. Keep main, the user's working files and dependencies unchanged. Use synthetic data and mock external effects. Keep output paths, ports and state independent if variants run together.
4. **Build only enough to decide.** Make each core interaction runnable. Share the same inputs and failure case. Provide a local entry point or exact command per option. Do not publish, merge, or promote a favorite automatically.
5. **Run the comparison.** Reset between trials. Try the same task and one awkward case in each variant, including the baseline if available. Report observed results separately from predictions. Compare the working tree with its starting state. Never reset unrelated changes.

## Handoff

Compare each option in a table with its launch command, observed outcome and tradeoff. Recommend one against the stated goal and name the result that would reverse the choice. If execution is unavailable, supply self-contained runnable snippets and a manual test, labeled **not run**. If only sketches are possible, call them sketches.

## Example

Use prototypes. Build two ways to reopen a closed tab. Compare immediate recovery with recovery after 15 seconds. Keep the original project unchanged.

Compare an undo toast with a recently closed list. Close tab A, open B, then recover A without losing B. Reset and repeat after 15 seconds. Record whether A is still recoverable, the number of actions and where focus lands.

If the toast is faster during the first trial but expires before the second, recommend the list when delayed recovery matters. Measure that difference before declaring a winner.
