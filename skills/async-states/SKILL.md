---
name: async-states
description: Verify asynchronous UI states for forms, lists and editors. Check idle, loading, empty, stale and retry states when pending requests fail, finish out of order or return validation errors.
---

# Check what changes while work is pending

Choose one action and one view. The old content, spinner and next available action can each have a different lifetime. A status should tell users what they can safely do now.

1. Map **state | entering event | displayed data | available actions | leaving event**. Distinguish first load from background refresh, empty from unknown, and transient failure from validation error. Record which state already has user edits or meaningful existing results.
2. Identify what can interrupt a request, such as Cancel, Back or editing another record. Track the submitted value, request ID and latest input separately. Before proposing Retry, check whether the request could already have caused a write.
3. Use local fixtures that hold and release responses in a chosen order. Test a confirmed failure separately from a timeout with unknown outcome. Never send messages, charge cards or issue production requests for these tests.
4. For each status check both recognizable feedback and the action that remains possible. Keep useful content when valid. Show which version was saved. Check that failure messages do not replace recoverable input.

## Handoff

Deliver the state table and two priority transitions with replay, expected UI and actual observation. Name the state owner when known. Without a runtime, trace the state updates in source and label the replays unrun. Keep implementation separate unless requested.

## Example

Use async-states. Trace a delayed rename while I keep typing. Show what happens to the newer draft when the earlier save fails or succeeds.

Submit `May`, hold the response, then type `June`.

1. Reject the first save with a validation error. The error should identify `May`. The input should still say `June`, and the next Save should submit `June`.
2. Reset and accept the first save after the same edit. `May` is now persisted. `June` should remain editable and marked unsaved. A generic “Saved” status would mislead the user.
