---
name: layered-story
description: Build a scroll-driven visual narrative with foreground, content, and background layers that still reads without motion. Use for a story with distinct scenes, not a generic landing-page animation pass.
---

# Layered story

Choose the one thing the reader should understand after the final scene. Sketch the plain reading order first. Treat motion as optional evidence of a relationship, not a substitute for text.

1. For each scene, record its message, one stable text anchor, the depth role of each visual asset, and its static equivalent. Use assets the project can ship. Keep labels and navigation in normal document flow.
2. Make each moving state derive from scroll position or an equivalent reversible input. Bound travel so layers don't cover controls or drift into the next scene. Don't capture scroll or require motion to reveal essential information.
3. Provide a static sequence when motion is reduced or scripting is unavailable. Ensure failed or slow images don't hide copy, shift focus, or collapse a scene.
4. Inspect each scene at its start, midpoint, and seam on narrow and wide screens. Replay forward and backward, use keyboard navigation, and check text contrast at the busiest frame, not just in the opening screenshot.

Return a scene sheet, the static fallback, and the checks observed versus not run. If visual generation is unavailable, use existing images, simple vector shapes, or a static storyboard.

## Example

A rain-garden diagram can move the water line between scenes while the names of each layer remain fixed and readable.
