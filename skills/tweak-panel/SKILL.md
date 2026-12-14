---
name: tweak-panel
description: Build a reversible, development-only panel for tuning motion, spacing, colors or gameplay values live. Use for interactive experimentation, not production settings or automatic source edits.
---

# Tweak panel

Make the adjustment visible immediately and easy to undo. The panel may change preview state, never source files.

1. **Locate the knobs.** Inspect the actual component or simulation and identify the smallest useful set of parameters. For each, record the source location, original value, type, unit, range and step or allowed choices. Preserve existing theme, responsive and reduced-motion behavior. Exclude secrets, permissions and arbitrary expressions.
2. **Isolate the panel.** Prefer an existing local story, sandbox or debug build. Otherwise use a build-time development guard that excludes the panel module and listeners from production. Start closed and require explicit activation. A query string, hidden CSS or a runtime toggle alone is not isolation. If exclusion cannot be established, build a separate local preview outside the shipped app.
3. **Wire a reversible preview.** Keep overrides in memory and scoped to the target instance. Validate typed and pasted values as well as slider input; reject non-finite values, clamp numeric bounds and allow only supported formats. Read overrides at render or update time. Avoid restarting the scene, touching the network or changing the underlying defaults.
4. **Give control back.** Provide a labeled trigger, keyboard-operable controls with units and current values, per-field and full reset, and a close action that restores focus. Avoid reserved shortcuts such as browser reload. Closing or unmounting must remove overrides and listeners. Reset by clearing overrides so current theme defaults apply.
5. **Export by choice.** Offer a user-triggered copy or selectable text diff showing only changed keys, original and proposed values, units and source locations. No filesystem endpoint, auto-save or implicit commit. Apply chosen defaults in a separate edit only when explicitly requested.

## Verification and handoff

Exercise open, live change, extremes, invalid input, reset, close and reopen. Check keyboard focus and confirm no unrelated instance changed. Inspect the production build for panel code and try the trigger there; it must be absent. If a production check is unavailable, keep the preview isolated and report what was not run. Return launch steps, controls, reset instructions and checks performed. Without write access, provide a standalone preview snippet and manual checks instead of claiming installation.

## Example

“Let me tune the drawer animation.” In a local story, bind a duration control to the drawer transition, with a replay button. For an original 180 ms value, try 100–400 ms in 10 ms steps. If the user selects 220 ms, export just that change; Reset returns to the current default. Verify reduced motion still takes precedence.
