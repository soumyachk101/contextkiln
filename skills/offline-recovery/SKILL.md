---
name: offline-recovery
description: Test a local-first edit through network loss, offline restart, reconnect and sync retries. Verify durable data, queued changes, conflicts and duplicate writes after a lost acknowledgment.
---

# Trace an offline edit through recovery

Pick one user action, such as editing a note. State which copy the person sees, where it is written, and what acknowledgment distinguishes local durability from server synchronization.

1. Write a timeline for connected → disconnected → changed locally → reopened → reconnected. Include an interrupted reconnect. Use synthetic data, an isolated local project and a mocked endpoint. Limit network changes to the test environment.
2. Record the visible status at each step, the local persisted value after restart, and the eventual state in the test endpoint. Only call a change durable when it survives reopen. Distinguish no pending work from no network.
3. Let the mock commit a write, then drop the acknowledgment. Reopen and retry. Track the change ID or version through the pending queue and mock history. Count logical writes as well as requests. Replaying a completed queue should leave the history unchanged.
4. If conflicts are supported, edit the remote fixture while disconnected. Compare both versions with the existing resolution rule. If there is no rule, flag the decision before discarding either version.

## Output

Return a transition table with **visible status | durable value | pending work | eventual result**, where observed. Note differences between a mocked transport, browser reload and installed-app reopen. Without controllable storage or transport, give a manual replay and mark unobserved values unknown. Suggest the smallest change that preserves data. Leave live settings and services untouched.

## Example

Use offline-recovery. Test an offline note rename in a local fixture. Reopen, lose the first sync reply and retry. Show whether the edit is lost or applied twice.

Rename note 7 from `Draft` to `Ready` offline. Reopen before reconnecting. Expect `Ready` with one pending edit. Let the mock save it but lose the reply. Restart again and retry. Expect one logical revision, an empty queue after confirmation and `Ready` on both sides. Compare with a reconnect that receives the first reply.
