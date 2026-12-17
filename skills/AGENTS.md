# skills/

> L2 | Parent: [../AGENTS.md](../AGENTS.md)

Each folder ships one portable Markdown document. Keep the YAML header first. Under `## Example`, start the first paragraph with `Use <id>. `. The catalog extracts this line as the chat prompt.

- `index.json` pins the skill file names and version for the CLI and OpenCode.
- `api-transition/SKILL.md` — map which client versions work through a rollout and rollback.
- `art-direction/SKILL.md` — choose a visual direction that fits the audience and the task.
- `async-states/SKILL.md` — trace what changes while a request is pending, cancelled or retried.
- `backfill-replay/SKILL.md` — replay an interrupted batch to expose skipped or repeated writes.
- `bug-repro/SKILL.md` — find the shortest failing sequence and a nearby case that passes.
- `build-drift/SKILL.md` — locate the first difference between two builds of the same revision.
- `change-review/SKILL.md` — show which inputs can trigger a regression in a diff.
- `change-slices/SKILL.md` — split a change into small steps, each with a test.
- `claim-ledger/SKILL.md` — match each technical claim to its sources and flag gaps.
- `data-reconcile/SKILL.md` — compare records by key when row counts look right.
- `design-audit/SKILL.md` — rank usability problems by their impact on one task.
- `feature-demo/SKILL.md` — show one feature in a still or a short walkthrough.
- `flaky-test/SKILL.md` — compare repeat runs with one variable changed at a time.
- `import-preview/SKILL.md` — check how the importer treats leading zeros, duplicate IDs and empty values.
- `issue-triage/SKILL.md` — group reports that describe the same failure and choose the next check.
- `keyboard-path/SKILL.md` — trace focus through a task, including its error path.
- `latency-budget/SKILL.md` — measure time from the user’s action to a usable result.
- `layered-story/SKILL.md` — plan a scrolling scene that also reads well without motion.
- `lessons/SKILL.md` — turn a repeated correction into a project rule with a check.
- `locale-fit/SKILL.md` — check long labels, dates and numbers across locales.
- `match-reference/SKILL.md` — turn a screenshot into visual checks that fit your product.
- `motion-review/SKILL.md` — find jumps, delays and interactions that are hard to interrupt.
- `native-upgrade/SKILL.md` — compare a browser feature with the current implementation and fallback.
- `offline-recovery/SKILL.md` — replay edits across disconnect, reconnect and restart.
- `package-surface/SKILL.md` — inspect the archive and test it from a clean consumer project.
- `prototypes/SKILL.md` — build alternatives and compare them on the same task.
- `quickstart-check/SKILL.md` — replay setup in a clean project and find the first missing step.
- `release-evidence/SKILL.md` — give reviewers a repeatable before-and-after check and its limits.
- `review-handoff/SKILL.md` — record what changed, what passed and where to resume.
- `rewrite/SKILL.md` — turn a rough request into a task with a clear finish line.
- `test-matrix/SKILL.md` — choose a small set of cases that each cover a different risk.
- `tweak-panel/SKILL.md` — try reversible adjustments in a development preview.
- `video-notes/SKILL.md` — turn a recording into timestamped observations and next steps.

[PROTOCOL]: Update this header on change, then check AGENTS.md
