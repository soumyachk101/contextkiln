---
name: offline-recovery
description: Review one local-first interaction through lost network, restart and reconnect. Separate durable local work from queued and synchronized work, then check that recovery neither loses nor duplicates a local change.
---

# Give each version a recovery story

Pick one user action, such as editing a note. State which copy the person sees, where it is written, and what acknowledgment distinguishes local durability from server synchronization.

1. Write a timeline for connected → disconnected → changed locally → reopened → reconnected. Include an interrupted reconnect. Choose ordinary authorized test data, an isolated local project and a mocked endpoint; don't impact a shared or live service.
2. Record the visible status at each step, the local persisted value after restart, and the eventual state in the test endpoint. Only call a change durable when it survives reopen. Distinguish no pending work from no network.
3. Drive the ambiguous window: the remote test endpoint records a save, then the acknowledgment doesn't arrive. Retry and count logical records, not just requests. Check that retry does not mark lost work as synced or create two records.
4. If a conflicting update can occur, document the existing resolution rule and give one example for each version kept. Don't claim “offline works” beyond the path tested or design new sync behavior without agreement.

## Output

Return a transition table with **visible status | durable value | pending work | eventual result**, where observed. Note differences between a mocked transport, browser reload and installed-app reopen. Suggest the smallest behavior change that preserves data; do not change live settings or make network writes.

## Example

Save an edited title while offline, reopen the project, and reconnect. The title must persist before reconnection; “Synced” should only appear after the test server acknowledges it. Repeat with one lost acknowledgment and verify one logical note revision, not two.
