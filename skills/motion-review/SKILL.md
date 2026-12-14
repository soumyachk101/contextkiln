---
name: motion-review
description: Audit an existing interface transition for confusing movement, sluggish feedback, interrupted gestures, keyboard focus and reduced motion. Use for animation review or debugging, not to create a demo or add tuning controls.
---

# Motion review

Judge an interaction by whether the next action works when the user expects it to. Start read-only. Change code only when asked, and keep testing local with disposable data. Never trigger purchases, sends or other real side effects to test a transition.

1. **Name the interaction.** Locate its trigger, visible target, state owner and completion or cancellation handlers. Identify what movement explains and how often the action repeats. A menu used every few seconds and an onboarding reveal have different costs. Use nearby controls as a baseline, not a universal duration.
2. **Trace three moments.** At input, mid-transition and after settling, record what the user sees, which element has focus, what can receive input and what the app reports as selected or expanded. Look for movement away from the trigger, a delay before feedback, a second layout jump or an invisible surface blocking clicks.
3. **Change your mind.** Try the action once normally. Repeat it rapidly, reverse it partway, then start a different action before the first finishes. For a drag, cancel before release. Wait past the original completion time. Compare the final state with the most recent valid intent; an old callback must not undo it.
4. **Check alternative inputs.** Try keyboard activation and dismissal where supported. Repeat with reduced motion enabled. Confirm orientation, feedback and focus survive without the full movement. Watch for cleanup that waits forever on a skipped animation event.
5. **Separate observations from guesses.** If a trace is available, correlate a visible hitch with work in that interval. Without one, report the symptom, not a frame rate or presumed bottleneck. If only source is available, identify the suspect path and provide a manual reproduction as an unconfirmed risk.

## Example finding

**Blocks input · Drawer**: Open, press Escape during entry, then immediately reopen. The drawer remains visible but focus jumps to its launcher when the earlier exit finishes. Check the exit callback against the current open state. Retest the same sequence with motion on and off; focus should remain in the reopened drawer.

Return the highest-impact findings first, each with a location, reproduction, observed versus expected result, smallest correction and retest. If no defect is reproduced, say which paths passed and which remain untested.
