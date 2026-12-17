---
name: motion-review
description: Audit an existing interface animation or transition for confusing movement, sluggish feedback, interrupted gestures, keyboard focus jumps and reduced motion bugs.
---

# Motion review

Judge an interaction by whether the next action works when the user expects it to. Start read-only. Change code only when asked, and keep testing local with disposable data. Never trigger purchases, sends or other real side effects to test a transition.

1. **Name the interaction.** Locate its trigger, visible target, state owner and completion or cancellation handlers. Identify what movement explains and how often the action repeats. A menu used every few seconds and an onboarding reveal have different costs. Compare with nearby controls used at a similar frequency.
2. **Trace three moments.** At input, mid-transition and after settling, record what the user sees, which element has focus, what can receive input and what the app reports as selected or expanded. Look for movement away from the trigger, a delay before feedback, a second layout jump or an invisible surface blocking clicks.
3. **Change your mind.** Try the action once normally. Repeat it rapidly, reverse it partway, then start a different action before the first finishes. For a drag, cancel before release. Wait past the original completion time. Check that an old callback cannot undo the most recent valid action.
4. **Check alternative inputs.** Try keyboard activation and dismissal where supported. Repeat with reduced motion enabled. Confirm orientation, feedback and focus survive without the full movement. Watch for cleanup that waits forever on a skipped animation event.
5. **Separate observations from guesses.** If a trace is available, correlate a visible hitch with work in that interval. For a recording alone, cite timestamps and visible frames. Leave frame rate, focus ownership and bottlenecks unverified without supporting data. With source alone, identify the suspect path and give an unrun manual replay.

## Findings

Rank by effect on the task, giving the location, replay, observed and expected results, smallest correction and retest. If nothing fails, say which paths passed and which remain untested.

## Example

Use motion-review. Open the drawer, dismiss it mid-animation and reopen it immediately. Check focus after it settles, then repeat with reduced motion.

**Drawer loses focus on reopen.** Open the drawer, press Escape during entry, then reopen before the exit finishes. If the old exit callback returns focus to the launcher, the next Tab can move outside the visible drawer. Compare a reopen after exit completes. Check the callback against the current open state. In both sequences, focus should remain in the reopened drawer with motion on or reduced.
