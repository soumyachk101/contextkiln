---
name: native-upgrade
description: Replace one custom browser interaction with a native web feature while preserving supported runtimes and accessibility. Use for legacy overlays, responsive components, or progressively enhanced interactions.
---

# Native upgrade

Pick one behavior, not a sweep of every old pattern. Name what the replacement would remove: a dependency, an event handler, or an observable failure.

1. Write the current interaction contract: trigger, result, dismissal or retry, and where focus goes. Check callers before treating a search hit as dead code.
2. Find the project's actual browser and embedded-webview floor. Verify the specific feature against current platform docs and compatibility evidence; record dates and missing runtimes. If the support floor is unknown, keep the existing path.
3. Decide between native-only, capability-gated enhancement, and keeping the implementation. Use one path per interaction; don't bind two controls or depend on animation to complete a task.
4. Replay the same scenario on both versions. Where there is a fallback, exercise it independently. Include keyboard, focus return, cancellation, and reduced motion or narrow layout where relevant. Label simulated feature absence separately from a real browser run.

Return the contract, compatibility decision, checks observed or not run, and the smallest rollback. Claim a speed change only after comparable measurement.

## Example

Navigation must still work when a view transition is unavailable. Check Back and focus without motion before testing the enhanced path.
