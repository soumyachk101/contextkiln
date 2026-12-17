---
name: native-upgrade
description: Assess a native web feature to replace custom browser interactions or legacy overlays. Check responsive components, accessibility, supported runtimes and fallback behavior.
---

# Native upgrade

Choose one interaction. Identify the dependency, event listener or observable failure that a native implementation could remove. For a review, stop at the decision. Edit only when requested.

1. Record the trigger, effect, dismissal or retry, and focus destination. Check all callers before removing shared logic. Capture one baseline run with local test data when possible.
2. Identify the oldest supported browser and embedded webview from project policy. Check the exact feature and options in primary documentation. Note links, versions, dates and any flags. If support remains unknown, retain the current path.
3. Choose native-only, progressive enhancement or the existing behavior. For an enhancement, check the required capability at the point of use. A method's presence alone cannot establish behavior. Keep one owner for each action so listeners never run twice.
4. Replay the same scenario on both versions. Where there is a fallback, exercise it independently. Include keyboard, focus return, cancellation, and reduced motion or narrow layout where relevant. Label simulated feature absence separately from a real browser run.

Report the decision per runtime, the evidence and the smallest rollback. Without a browser, give an unrun replay for both paths. Claim a speed change only after comparable measurement.

## Example

Use native-upgrade. Assess view transitions for item navigation. Check Back, focus and the fallback in our supported browsers before changing code.

Open an item, return with Back, then open another item. Check the route, history entries and keyboard focus with transitions enabled, disabled and unavailable. A skipped animation must still update the route exactly once. If any path duplicates navigation, keep the original navigation code and limit the enhancement to presentation.
