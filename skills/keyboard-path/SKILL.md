---
name: keyboard-path
description: Trace one keyboard-only task through focus changes, dialogs, validation errors and recovery. Use for lost focus, unreachable controls or broken tab order, not a full accessibility certification or visual critique.
---

# Follow focus past the happy path

Pick one action with a clear end, such as renaming a file. Record the starting control and the element that should receive focus when the action ends. Use synthetic items in a disposable view; do not submit live forms.

1. **Enter.** Start outside the component. Reach it without clicking or forcing focus in code. Record the visible indicator, role and accessible name where inspection is available. Use the control's expected keys: a composite widget may use arrows inside a single tab stop.
2. **Interrupt.** Open the control and change state. Try a validation failure, cancellation, or removal of the focused item. Record the key, active element before and after, and what is now visible. Check whether the next action can still be taken. A visually highlighted row and a focused button are not necessarily the same thing.
3. **Leave.** Check reverse travel and the normal exit. For a modal, test that keyboard focus stays inside while open and returns to a useful place on close. For nonmodal content, check that the user can leave it. If the opener disappears, use the next logical target rather than sending focus to the page start.
4. **Verify the observation.** Distinguish a visible ring from actual focus and a programmatic name from a spoken announcement. Record the browser, OS, keyboard navigation settings and any assistive technology actually used. Do not infer screen reader behavior from a DOM snapshot.

## Handoff

Give the shortest failing key sequence, expected and actual focus destinations, the task it blocks and a retest including a successful exit. Without a running view, mark findings as **static hypotheses** and give an unrun key sequence. Suggest a localized fix; edit only when asked.

## Example

Open Rename with Enter, clear the name, submit, then press Escape. If the dialog closes but Tab restarts at the header, trace whether the opener survived the error render. Check a successful rename separately: the row may have moved after sorting.
