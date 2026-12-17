---
name: layered-story
description: Plan or build a scroll-driven narrative with foreground, content and background layers. Keep scenes readable with reduced motion, keyboard navigation and a static fallback.
---

# Layered story

Name the relationship the reader should understand after the final scene. Write the headings and captions in reading order first. For a storyboard request, stop at the scene plan. Build only when requested.

1. For each scene, record its message, stable text anchor, layer order, moving element and static equivalent. Explain what the movement teaches. Keep decorative layers out of the reading order. Use assets the project can ship. Keep labels and navigation in normal document flow.
2. Derive each state from scroll position or another reversible input. Recalculate bounds on resize and after fonts or images settle. Bound travel so layers don't cover controls or drift into the next scene. Don't capture scroll or require motion to reveal essential information.
3. Start with a static sequence. Enhance it only when scripting and motion are available. Remove pinning and extra scroll space for reduced motion. Ensure failed or slow images cannot hide copy, shift focus or collapse a scene.
4. Inspect each scene at its start, midpoint, and seam on narrow and wide screens. Replay forward and backward, open a direct link to the middle scene and navigate by keyboard. Check contrast at the busiest frame.

Return a scene sheet, the static fallback, and the checks observed versus not run. If assets are unavailable, use a text storyboard. Without a renderer, leave contrast and overlap checks unverified.

## Example

Use layered-story. Plan a three-scene scrolling diagram of a rain garden from runoff to drainage. Include captions and an equivalent reduced-motion version.

1. **Arrival.** Show runoff entering a rain garden. Keep the inlet label beside the channel.
2. **Collection.** Raise the water line while the surface label stays visible.
3. **Drainage.** Lower the water line and reveal the soil path without moving the caption.

For the static version, pair each caption with a separate diagram. Load Collection directly, resize and scroll back. Check that no water layer covers the inlet label and the sequence still makes sense with motion disabled.
