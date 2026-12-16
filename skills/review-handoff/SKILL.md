---
name: review-handoff
description: Hand off an unfinished repository change so a different person can resume at the exact verified state. Include dirty boundaries, completed checks, pending decisions and one runnable next step, not a generic status report.
---

# Leave a usable stopping point

Write the handoff for someone who has neither your shell history nor your session state. Give them what would let them decide whether to trust a result and safely continue.

1. Record the base revision, work branch, current diff scope, and whether relevant changes are committed or local. Distinguish your files from preexisting edits. Do not stash, reset, stage, commit or push merely to make the handoff neat.
2. Name the invariant behind the change and the edge case most likely to be lost during cleanup. Link to the smallest source-and-test pair, using real paths rather than guessed locations. Give setup context only if it changes the result.
3. List checks with exact commands, revision or diff, result and environment. A check run before a later edit is stale unless clearly scoped to unaffected work. Distinguish unrun, blocked, failing and passing.
4. Give one next action written as a stop rule: experiment, expected observation and what to do if it differs. Record decisions that need the owner. Replace private fixture data with a synthetic equivalent; don't include credential locations or secret values.

## Output

Use **current state / why this change / verified / open / resume here**. Write to a repository note only when asked. If replacing an older handoff, preserve still-open blockers and remove claims made stale by later edits.

## Example

A queued-search fix passes a controlled promise test but hasn't been checked with the desktop runtime. Record the exact test and diff. Next step: run the shell build against two dummy searches, reset while one is pending, and observe the empty result area; stop if stale results render. Do not label the runtime as verified.
