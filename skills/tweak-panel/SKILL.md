---
name: tweak-panel
description: Build a reversible, development-only panel with live sliders for tuning motion, spacing, colors or gameplay values. Preview, reset and export changes without writing defaults.
---

# Tweak panel

Keep adjustments in the preview. Never expose a panel action that writes source files or production settings.

1. **Choose controls.** Inspect the component or simulation. For each tunable parameter, record the source location, default, type, unit, range and step or allowed choices. Preserve existing theme, responsive and reduced-motion behavior. Exclude secrets, permissions and arbitrary expressions.
2. **Isolate the panel.** Prefer an existing local story, sandbox or debug build. Otherwise use a build-time development guard that excludes the panel module and listeners from production. Start closed and require explicit activation. A query string, hidden CSS or a runtime toggle alone is not isolation. If uncertain, build a separate local preview outside the app.
3. **Wire a reversible preview.** Keep overrides in memory and scoped to the target instance. Validate typed, pasted and slider input. Reject non-finite values, clamp numbers to bounds and allow only supported formats. Read overrides at render or update time. Avoid restarting the scene, touching the network or changing the underlying defaults.
4. **Support keyboard use.** Provide a labeled trigger, keyboard-operable controls with units and current values, per-field and full reset, and a close action that restores focus. Avoid reserved shortcuts such as browser reload. Closing or unmounting must remove overrides and listeners. Reset by clearing overrides so current theme defaults apply.
5. **Export by choice.** Offer a copy button or selectable diff with changed keys, original and proposed values, units and source locations. No filesystem endpoint, auto-save or implicit commit. Apply chosen defaults in a separate edit only when explicitly requested.

## Verification and handoff

Exercise open, live change, extremes, invalid input, reset, close and reopen. Check keyboard focus and confirm no unrelated instance changed. Inspect the production build for panel code and try the trigger there. Both must be absent. If a production check is unavailable, keep the preview isolated and report what was not run. Return launch steps, controls, reset instructions and checks performed. With read-only access, supply a standalone preview snippet and manual checks.

## Example

Use tweak-panel. Make a local preview where I can adjust the drawer duration, replay it and reset to the theme default. Keep the panel out of production.

Bind a duration slider to one drawer in a local story. For a 180 ms default, try 100–400 ms in 10 ms steps. Select 220 ms and replay. A second drawer should still use 180 ms. Export only the changed duration with its source location.

Enable reduced motion and ensure the override cannot restore the animation. Clear the override, close the panel and reopen it. The preview should follow the current theme default again.
