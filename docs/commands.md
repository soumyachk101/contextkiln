# Chat examples

Choose an installed skill and adapt its example to your project. Paste only the text in the box into chat. If your tool has no skill loader, copy the full instructions from the [Workshop](../explorer/README.md) first.

For [Claude Code](https://code.claude.com/docs/en/skills), use the short slash command for a project skill or the namespaced command for the plugin. For [Codex CLI](https://learn.chatgpt.com/docs/build-skills), select the skill with `$`. See [other tools](../README.md#chat-commands) for their own syntax.

[debug](#debug) · [refine](#refine) · [explore](#explore) · [feedback](#feedback) · [evolve](#evolve) · [showcase](#showcase) · [handoff](#handoff) · [resilience](#resilience) · [data](#data) · [pipeline](#pipeline) · [web-proof](#web-proof)

## debug

Reproduce a bug and show what the fix protects.

### [bug-repro](../skills/bug-repro/SKILL.md)

`/bug-repro` · `/contextkiln:bug-repro` · `$bug-repro`

```text
Use bug-repro. Search for tea and press Reset before the results arrive. Compare with a normal search. Show the shortest failing sequence without editing files.
```

### [test-matrix](../skills/test-matrix/SKILL.md)

`/test-matrix` · `/contextkiln:test-matrix` · `$test-matrix`

```text
Use test-matrix. Choose the smallest set of cases for stale search results after Reset or a newer query. Give the expected list and the mistake each case catches.
```

### [release-evidence](../skills/release-evidence/SKILL.md)

`/release-evidence` · `/contextkiln:release-evidence` · `$release-evidence`

```text
Use release-evidence. Check this CSV export patch against its base. Zero should export as 0 and null as an empty field. Give a reviewer the replay and any blockers.
```

## refine

Check one interaction by sight and by keyboard.

### [design-audit](../skills/design-audit/SKILL.md)

`/design-audit` · `/contextkiln:design-audit` · `$design-audit`

```text
Use design-audit. Review the returns screen at phone width. Can shoppers tell which order they can return and by when? Rank the problems before any edits.
```

### [keyboard-path](../skills/keyboard-path/SKILL.md)

`/keyboard-path` · `/contextkiln:keyboard-path` · `$keyboard-path`

```text
Use keyboard-path. Trace Rename using only the keyboard. Submit an empty name, close the dialog with Escape and report where Tab lands. Check a successful rename too.
```

### [motion-review](../skills/motion-review/SKILL.md)

`/motion-review` · `/contextkiln:motion-review` · `$motion-review`

```text
Use motion-review. Open the drawer, dismiss it mid-animation and reopen it immediately. Check focus after it settles, then repeat with reduced motion.
```

## explore

Compare design directions in a working preview.

### [art-direction](../skills/art-direction/SKILL.md)

`/art-direction` · `/contextkiln:art-direction` · `$art-direction`

```text
Use art-direction. Choose a mobile layout for a night market guide. Visitors need to find stalls still open. Show the reading order and one tradeoff.
```

### [prototypes](../skills/prototypes/SKILL.md)

`/prototypes` · `/contextkiln:prototypes` · `$prototypes`

```text
Use prototypes. Build two ways to reopen a closed tab. Compare immediate recovery with recovery after 15 seconds. Keep the original project unchanged.
```

### [tweak-panel](../skills/tweak-panel/SKILL.md)

`/tweak-panel` · `/contextkiln:tweak-panel` · `$tweak-panel`

```text
Use tweak-panel. Make a local preview where I can adjust the drawer duration, replay it and reset to the theme default. Keep the panel out of production.
```

## feedback

Turn a recorded review into a brief and a project rule.

### [video-notes](../skills/video-notes/SKILL.md)

`/video-notes` · `/contextkiln:video-notes` · `$video-notes`

```text
Use video-notes. Review the attached checkout recording. Mark when the address jumps out of view, separate what you see from the narration and give steps to reproduce it.
```

### [rewrite](../skills/rewrite/SKILL.md)

`/rewrite` · `/contextkiln:rewrite` · `$rewrite`

```text
Use rewrite. Turn this into an investigation brief. I searched for tea, opened a result and went back. The query vanished. Maybe caching? Find out why without edits.
```

### [lessons](../skills/lessons/SKILL.md)

`/lessons` · `/contextkiln:lessons` · `$lessons`

```text
Use lessons. The video sitemap dropped a zero view count. Zero is valid. Only absent counts should be omitted. Propose a rule and a test here in chat.
```

## evolve

Change an API without losing compatibility or speed.

### [api-transition](../skills/api-transition/SKILL.md)

`/api-transition` · `/contextkiln:api-transition` · `$api-transition`

```text
Use api-transition. Plan a rename from limit to pageSize where zero means no results. Show all four reader and writer combinations, including rollback. Leave code unchanged.
```

### [change-slices](../skills/change-slices/SKILL.md)

`/change-slices` · `/contextkiln:change-slices` · `$change-slices`

```text
Use change-slices. Plan how to remember a reading position per document and let me clear one. Give an independent check for each step and leave the code unchanged.
```

### [latency-budget](../skills/latency-budget/SKILL.md)

`/latency-budget` · `/contextkiln:latency-budget` · `$latency-budget`

```text
Use latency-budget. Measure from pressing Enter to the first selectable search result. Separate cold and cached runs. Report timeouts and failed searches alongside the timings.
```

## showcase

Compare a build with its reference, check the docs and record a demo.

### [match-reference](../skills/match-reference/SKILL.md)

`/match-reference` · `/contextkiln:match-reference` · `$match-reference`

```text
Use match-reference. Compare our invoice header with the attached checkout screenshot. Check how easily the total and Pay action can be found at phone width. Review only.
```

### [quickstart-check](../skills/quickstart-check/SKILL.md)

`/quickstart-check` · `/contextkiln:quickstart-check` · `$quickstart-check`

```text
Use quickstart-check. Follow this README in a clean project. Find the first missing step and retry with the smallest correction. Verify the example and leave the docs unchanged.
```

### [feature-demo](../skills/feature-demo/SKILL.md)

`/feature-demo` · `/contextkiln:feature-demo` · `$feature-demo`

```text
Use feature-demo. Make a short local demo of pinning a file named Notes above Budget. Include a still for reduced motion and alt text. Use fictional files.
```

## handoff

Sort incoming reports, review a diff and pass work to the next maintainer.

### [issue-triage](../skills/issue-triage/SKILL.md)

`/issue-triage` · `/contextkiln:issue-triage` · `$issue-triage`

```text
Use issue-triage. Group these reports by the action that failed. Flag likely duplicates and name the next check for each group. Leave the tracker unchanged.
```

### [change-review](../skills/change-review/SKILL.md)

`/change-review` · `/contextkiln:change-review` · `$change-review`

```text
Use change-review. Review this sorting diff for behavior changes. For each finding show an input the caller can actually send, its expected order and the new order. Do not edit.
```

### [review-handoff](../skills/review-handoff/SKILL.md)

`/review-handoff` · `/contextkiln:review-handoff` · `$review-handoff`

```text
Use review-handoff. Summarize this unfinished change for the next maintainer. Identify local-only files, checks still valid, and one safe next step. Return the note here.
```

## resilience

Check what happens when requests lag, networks drop or text changes.

### [async-states](../skills/async-states/SKILL.md)

`/async-states` · `/contextkiln:async-states` · `$async-states`

```text
Use async-states. Trace a delayed rename while I keep typing. Show what happens to the newer draft when the earlier save fails or succeeds.
```

### [offline-recovery](../skills/offline-recovery/SKILL.md)

`/offline-recovery` · `/contextkiln:offline-recovery` · `$offline-recovery`

```text
Use offline-recovery. Test an offline note rename in a local fixture. Reopen, lose the first sync reply and retry. Show whether the edit is lost or applied twice.
```

### [locale-fit](../skills/locale-fit/SKILL.md)

`/locale-fit` · `/contextkiln:locale-fit` · `$locale-fit`

```text
Use locale-fit. Check whether entering 1,20 euros survives Save and reopen in a decimal-comma locale. Compare the stored amount with a decimal-point locale.
```

## data

Preview imports, replay an interrupted backfill and account for every record.

### [import-preview](../skills/import-preview/SKILL.md)

`/import-preview` · `/contextkiln:import-preview` · `$import-preview`

```text
Use import-preview. Preview CSV rows with account codes 0017 and 17 and quantities 0 and 2. Show the parsed types, distinct keys and rejected records. Do not write data.
```

### [backfill-replay](../skills/backfill-replay/SKILL.md)

`/backfill-replay` · `/contextkiln:backfill-replay` · `$backfill-replay`

```text
Use backfill-replay. Simulate five IDs in batches of two. Stop between a write and its checkpoint. Compare the restart with a clean run and report skipped or repeated IDs.
```

### [data-reconcile](../skills/data-reconcile/SKILL.md)

`/data-reconcile` · `/contextkiln:data-reconcile` · `$data-reconcile`

```text
Use data-reconcile. Compare source rows A=4, B=7, C=7 with destination rows A=4, B=7, B=7. Explain why totals agree and report discrepancies by key without changing data.
```

## pipeline

Isolate flaky tests, explain build differences and check the package a user receives.

### [flaky-test](../skills/flaky-test/SKILL.md)

`/flaky-test` · `/contextkiln:flaky-test` · `$flaky-test`

```text
Use flaky-test. This test passes alone and fails in the suite. Compare both orders with its predecessor. Stop after six local attempts and report the first difference.
```

### [build-drift](../skills/build-drift/SKILL.md)

`/build-drift` · `/contextkiln:build-drift` · `$build-drift`

```text
Use build-drift. Compare these two release archives from the same commit. Find the first difference in contents, modes or metadata and explain its effect. Preserve both files.
```

### [package-surface](../skills/package-surface/SKILL.md)

`/package-surface` · `/contextkiln:package-surface` · `$package-surface`

```text
Use package-surface. Check this local CLI archive in a clean consumer project. Exercise a command that reads packaged data and a missing-key case. Do not publish.
```

## web-proof

Modernize one browser experience, verify its claims, and make the story readable without motion.

### [native-upgrade](../skills/native-upgrade/SKILL.md)

`/native-upgrade` · `/contextkiln:native-upgrade` · `$native-upgrade`

```text
Use native-upgrade. Assess view transitions for item navigation. Check Back, focus and the fallback in our supported browsers before changing code.
```

### [claim-ledger](../skills/claim-ledger/SKILL.md)

`/claim-ledger` · `/contextkiln:claim-ledger` · `$claim-ledger`

```text
Use claim-ledger. Check whether the feature in these release notes works by default in every supported browser. Link each claim to evidence and flag any gaps.
```

### [layered-story](../skills/layered-story/SKILL.md)

`/layered-story` · `/contextkiln:layered-story` · `$layered-story`

```text
Use layered-story. Plan a three-scene scrolling diagram of a rain garden from runoff to drainage. Include captions and an equivalent reduced-motion version.
```
