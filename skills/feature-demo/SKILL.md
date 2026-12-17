---
name: feature-demo
description: Create a still product illustration or a short animated UI walkthrough for a feature card, docs page or release. Use to show one action and its result, not to analyze a recording, compare prototypes or prove a bug fix.
---

# Feature demo

State what the viewer should see after one action. Make the result legible on a phone with motion disabled.

1. **Choose the frame.** Find the intended placement, its smallest display size and the requested format. Use approved product references for labels and visual details. If the design is hypothetical, call it a concept. If the destination is unknown, default to a responsive standalone preview and state that choice.
2. **Stage the result first.** Start with the changed item at its final size. Leave one nearby unchanged item for comparison and enough surrounding UI to identify the control. Crop secondary navigation before shrinking type. Use invented records with consistent labels and counts. Keep the mock local: no real account actions, private data, remote assets or publishing without permission.
3. **Make the action legible.** For a still, pair the trigger with the visible outcome. For motion, work backward from the result to the starting state. Give the pointer a real target, show activation, then move only the affected items. Anchor the pointer to the target's layout, not a fixed screen coordinate. Hold the result long enough to read. On replay, restore the starting data and cancel old timers before restarting.
4. **Build the asset.** Use the project's existing tools or a self-contained local preview. Supply a meaningful static result for reduced motion and a text alternative describing the outcome. Keep simulated controls out of keyboard navigation. For a loop, provide a keyboard-accessible pause control and verify that resuming continues from the paused frame.
5. **Check the delivered size.** Inspect the smallest and largest placements. Confirm pointer alignment, no clipped labels, and the same result after a second replay. If export or rendering is unavailable, provide editable source and a numbered storyboard with expected frames. Label unverified steps. Never present a simulation as footage of the live app.

## Delivery

Deliver the asset or preview path, how to replay it, the text alternative and what was actually checked. Open the exported file separately to catch dependencies that worked only in the source preview.

## Example

Use feature-demo. Make a short local demo of pinning a file named Notes above Budget. Include a still for reduced motion and alt text. Use fictional files.

Show Notes beneath Budget. Activate the pin beside Notes. Move Notes above Budget and keep its pin visible. The final still must convey the outcome on its own. Suitable alt text is “Notes is pinned to the top of the file list, above Budget.”
