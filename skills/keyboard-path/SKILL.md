---
name: keyboard-path
description: Trace keyboard accessibility, tab order and focus recovery through dialogs, menus and forms. Use for unreachable controls, focus traps, validation errors or lost focus after dismissal.
---

# Follow focus past the happy path

Pick one action with a clear end, such as renaming a file. Record the starting control and the element that should receive focus when the action ends. Use synthetic items in a disposable view. Do not submit live forms. Limit conclusions to this path.

1. **Enter.** Start outside the component. Reach it without clicking or forcing focus in code. Record the visible indicator, role and accessible name where inspection is available. Follow the component's key model. In a list with one tab stop, check arrow movement and the active option separately.
2. **Interrupt.** Open the control and change state. Try a validation failure, cancellation, or removal of the focused item. Record the key, active element before and after, and what is now visible. Check whether the next action can still be taken. When the view rerenders, trace focus immediately and after the update settles. Look for sticky content covering the focus indicator.
3. **Leave.** Check reverse travel and the normal exit. For a modal, test that keyboard focus stays inside while open and returns to a useful place on close. For nonmodal content, check that the user can leave it. If the opener disappears, use the next logical target rather than sending focus to the page start.
4. **Verify the observation.** Distinguish a visible ring from actual focus and a programmatic name from a spoken announcement. Record the browser, OS, keyboard navigation settings and any assistive technology actually used. Do not infer screen reader behavior from a DOM snapshot.

## Handoff

Give the shortest failing key sequence, expected and actual focus destinations, the task it blocks and a retest including a successful exit. Without a running view, mark findings as **static hypotheses** and give an unrun key sequence. Suggest a localized fix. Edit only when asked.

## Example

Use keyboard-path. Trace Rename using only the keyboard. Submit an empty name, close the dialog with Escape and report where Tab lands. Check a successful rename too.

**Rename a file.** Tab to Rename on the `alpha` row → Enter → clear the name → submit → Escape → Tab.

Before Escape, the invalid name should be correctable without leaving the dialog. Escape should restore focus to Rename. If Tab restarts at the header, inspect whether the error render replaced the opener. Repeat with a valid name that changes the sort order. Track the item by ID so returning to the old row index cannot pass the check.
