---
name: async-states
description: Design and verify the user-visible states of a form, list or editor while asynchronous work is pending. Map idle, loading, retry, empty, stale and failure transitions before proposing UI changes.
---

# Draw the edges, not just the loading screen

Choose one action and one view. The old content, spinner and next available action can each have a different lifetime. A status should tell users what they can safely do now.

1. Map **state | entering event | displayed data | available actions | leaving event**. Distinguish first load from background refresh, empty from unknown, and transient failure from validation error. Record which state already has user edits or meaningful existing results.
2. Identify the action that races completion, such as Cancel, Back or opening another record. Decide what happens to the old response after that action. If retry is offered, state whether it repeats a read or repeats an irreversible operation; never assume these are equivalent.
3. Pick transitions that are hard to inspect by clicking fast. Drive completion and failure with deterministic local fixtures. Use harmless synthetic input; don't send messages, charge cards or issue production requests.
4. For each status check both recognizable feedback and the action that remains possible. Keep useful content when it is still valid; do not show “saved” while the only copy is a pending local edit. Check that failure messages do not replace recoverable input.

## Handoff

Deliver the state table and two priority transitions with replay, expected UI and actual observation. Name the state owner when known. If the runtime wasn't exercised, distinguish the proposed state map from runtime evidence. Keep implementation separate unless requested.

## Example

Saving a rename fails after the user already typed a different value. The error applies to the submitted value. Keep the newer input, show that nothing was saved, and let the next Save use the new text. Check that an older save's successful response cannot clear it.
