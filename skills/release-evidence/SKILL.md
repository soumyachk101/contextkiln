---
name: release-evidence
description: Review an existing patch for functional regressions and prepare reproducible before-and-after evidence for a pull request. Use for QA or a readiness check, not to implement a feature, publish a PR or deploy.
---

# Release evidence

Make it possible for another person to check the claim without trusting the summary. Review by default. Do not edit the patch, commit, push, post, merge or deploy without explicit permission.

1. **Pin the comparison.** Identify the intended base and the exact candidate, including local edits. Read the diff and trace the changed behavior to its caller. If the base is uncertain, state what you can inspect without it. Never reset, stash or overwrite someone else's work to obtain a baseline.
2. **Choose a witness and a control.** Pick one action that exposes the claimed fix and one similar action whose outcome must not change. Write the expected results before testing. Use synthetic data in an isolated environment. Avoid real transactions, messages and production writes.
3. **Replay both actions.** Use the same inputs, starting state and settings on both revisions. Run relevant existing checks. Capture exact observed values, commands or steps, and the environment. For visual changes, match viewport and interaction state, and verify the outcome beyond a screenshot. Keep private information out of artifacts.
4. **Challenge the result.** Separate the fix from the regression check. If the witness already passed on the base, the claimed fix remains unproven. If the control fails on both versions, record an existing failure. If only the candidate breaks it, report a regression even when the fix works. Invalidate stale results if the patch changes.

## Handoff

Lead with confirmed blockers, each with a location, reproduction and user impact. Separate hypotheses. Give a paste-ready record: **base → candidate**, **steps**, **expected | before | after** for both actions, **checks run**, and **remaining gaps**. State whether the specific claim was demonstrated, contradicted or inconclusive.

Missing a revision, runner or browser? Mark affected checks **not run**, name the blocker and give a manual replay. Label static findings and simulated results. Never turn a fixture pass into a full-app claim or present an unrun check as passing.

## Example

Use release-evidence. Check this CSV export patch against its base. Zero should export as 0 and null as an empty field. Give a reviewer the replay and any blockers.

Export two synthetic rows and inspect the raw CSV fields. For this hypothetical result, report both findings.

- Measured `0` went from empty to `0`. The candidate preserves zero.
- Unknown `null` went from empty to `0`. This blocks release because it turns an unknown count into a measurement.
