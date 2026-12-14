---
name: prototypes
description: Build and compare isolated alternatives for one design or engineering decision. Use when the user wants working variations to try before choosing a direction, not a single specified fix.
---

# Prototypes

Decide what the user should be able to do before deciding what to build.

1. **Set a fair test.** State the task, the most important constraint, a common starting state, and what counts as success. Inspect the existing behavior first. Record the starting revision and modified files when using Git.
2. **Separate the bets.** Use the requested count, otherwise aim for five small alternatives. Give each a distinct mechanism and a prediction that can fail. If two differ only by styling, replace one. Prefer fewer honest alternatives to filler and explain any shortfall.
3. **Isolate each build.** Use fresh scratch directories outside the checkout, a disposable copy of the relevant component, or an existing isolated preview environment. Keep main, the user's working files and dependencies unchanged. Use synthetic data and mock external effects. Parallelize only when allowed and outputs, ports and state are independent; otherwise run sequentially.
4. **Build only enough to decide.** Make each core interaction runnable. Share the same inputs and failure case. Provide a local entry point or exact command per option. Do not publish, merge, or promote a favorite automatically.
5. **Run the comparison.** Reset between trials. Try the same task and one awkward case in each variant, including the baseline if available. Report observed results separately from predictions. Check the original working tree against the starting state; never reset unrelated changes.

## Handoff

Give a compact table: option, how to try it, observed result, tradeoff. Recommend one based on the stated goal, identify what could change the choice, then let the user choose. If execution is unavailable, supply self-contained runnable snippets and a manual test, labeled **not run**. If only sketches are possible, call them sketches.

## Example

“Try five ways to recover an accidentally closed tab.” Compare an undo toast, a history drawer, a pinned recent item, a command search and a reopen shortcut. Close a tab, open a different one, wait 15 seconds, then try to recover the first tab without losing the second. Count actions and note whether recovery remains discoverable without knowing a shortcut.
