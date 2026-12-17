---
name: review-handoff
description: Hand off an unfinished repository change so a different person can resume at the exact verified state. Include dirty boundaries, completed checks, pending decisions and one runnable next step, not a generic status report.
---

# Leave a usable stopping point

Write the handoff for someone who has neither your shell history nor your session state. Give them what would let them decide whether to trust a result and safely continue.

1. Record the base, current revision, work branch and diff scope. Identify staged, unstaged and untracked files needed to resume. State what a fresh checkout would lack. Distinguish your edits from preexisting work. If repository access is unavailable, mark the state unverified. Never stash, reset, stage, commit or push for tidiness.
2. Name the invariant behind the change and the edge case most likely to be lost during cleanup. Link to the smallest source-and-test pair, using real paths rather than guessed locations. Give setup context only if it changes the result.
3. List checks with exact commands, revision or diff, result and environment. A check run before a later edit is stale unless clearly scoped to unaffected work. Distinguish unrun, blocked, failing and passing.
4. Give one next action with an expected observation and a stop condition. Record decisions that need the owner. Replace private fixture data with a synthetic equivalent. Omit credential locations and secret values.

## Output

Use **current state / why this change / verified / open / resume here**. Write to a repository note only when asked. If replacing an older handoff, preserve still-open blockers and remove claims made stale by later edits.

## Example

Use review-handoff. Summarize this unfinished change for the next maintainer. Identify local-only files, checks still valid, and one safe next step. Return the note here.

A controlled promise test passes for the search fix. The desktop runtime remains unchecked. Record the exact test and diff. If its fixture is untracked, make that clear before giving the replay. In the desktop build, reset while a dummy search is pending. Stop if the list repopulates when the request finishes.
