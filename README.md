# ContextKiln

<picture>
  <source media="(max-width: 600px)" srcset="assets/cover-mobile.svg" />
  <img src="assets/cover.svg" width="880" alt="Make the work checkable. ContextKiln: 33 skills, 11 field kits." />
</picture>

**33 skills, 11 field kits for Claude Code, Codex, Cursor, OpenCode, Kiro CLI, Antigravity, and other supported tools.**

Give your coding agent a way to handle a job you can check: reproduce a bug, replay an interrupted backfill, or inspect the files users actually receive. Each skill is a readable Markdown instruction file. Installing one does not run it.

[Install](#install) · [Field kits](#field-kits) · [Try a runnable example](#try-the-data-kit) · [Offline Workshop](#open-the-workshop) · [Skill index](#skill-index) · [Benchmarks](#installer-benchmark) · [MIT License](#license)

## Install

Open a terminal in the project where you want to use the skills. **To choose your editor instead of defaulting to Codex, start here:**

```sh
npx skills@1.11.0 add soumyachk101/contextkiln
```

This uses the separate [Skills CLI](https://github.com/vercel-labs/skills) to fetch ContextKiln from GitHub. Choose the skills and supported editors in its prompts. No manual clone or ContextKiln npm install is needed.

| If you want to… | Use this |
| --- | --- |
| Choose editors for one project | `npx skills@1.11.0 add soumyachk101/contextkiln` |
| Choose editors for your user account, across projects | `npx skills@1.11.0 add soumyachk101/contextkiln --global` |
| Browse or install from the released ContextKiln package | `npx contextkiln@1.4.1` |
| Try ContextKiln’s 79-target picker | [Run the GitHub source preview](#expanded-picker-github-source) |
| Install a native plugin instead of individual skill files | [Follow your editor’s setup](#native-plugins) |

Choose one route per editor to avoid duplicate skills. The GitHub commands above follow the default branch; [pin a reviewed revision](docs/plugins.md#pin-a-revision) for reproducible installs.

### Published ContextKiln CLI

[Version 1.4.1](https://www.npmjs.com/package/contextkiln/v/1.4.1) requires Node.js 22.20+. That release bundles 30 skills and 10 field kits; the new Web Proof kit is available from the GitHub source, not npm 1.4.1. Its interactive picker installs **one selected target per run, into the current project**: Claude Code, Codex, Cursor, OpenCode, Kiro CLI, or Antigravity.

```sh
npx contextkiln@1.4.1
```

Choose a skill or kit, choose your editor, review the destination, then type `install`. Opening the picker does not install anything. Use these commands when you know what you’re looking for:

```sh
npx contextkiln@1.4.1 list
npx contextkiln@1.4.1 find checkpoint
npx contextkiln@1.4.1 add backfill-replay --agent cursor
npx contextkiln@1.4.1 add data --agent claude-code
```

`list` and `find` are read-only. `add` accepts a skill or a field-kit ID and previews the project install before asking for confirmation. For scripted project installs, use `--yes` only after reviewing the intended files.

If you want the **command** on your PATH without running `npx` every time:

```sh
npm install -g contextkiln@1.4.1
contextkiln list
```

That installs the CLI, **not global skills**. For global skills today, use the Skills CLI’s `--global` route above. After installing skills, start a new session in your editor and ask for one by name:

> Use backfill-replay. Show me which rows this job can skip if it stops after a write but before saving its checkpoint. Don't change the database.

### Expanded picker (GitHub source)

The picker on GitHub has **79 targets from the pinned installer registry**, multi-select, and a separate Global option. These features **are not in npm 1.4.1**.

```sh
npx --package=github:soumyachk101/contextkiln#5ea4ddb6d4c0b37401d64f8f115ae9fc9a5ed836 -- contextkiln
```

1. Choose a skill or kit. At the target prompt, type `?` for the full list, `/gemini` to search, or select several IDs, such as `claude-code,codex,cursor`.
2. Press Enter for **Project**, or type `global` to install into supported home directories. Some targets are project-only.
3. Review the file paths. Type `install` for Project or `install global` for Global. Press Enter instead to cancel.

Append `agents` to the source command to list every target without installing. A catalog entry is not a claim that its native app was tested. [See the standalone CLI reference](docs/npm-cli.md) for scope and file-handling details.

### Native plugins

The portable routes copy selected skills. Native routes load ContextKiln through the tool’s own plugin or catalog system. Pick the one that matches your editor:

| Tool | Setup |
| --- | --- |
| Claude Code | [Add the marketplace and install ContextKiln](docs/plugins.md#claude-code) |
| Codex CLI | [Add the marketplace and install ContextKiln](docs/plugins.md#codex-cli) |
| Cursor | [Clone into Cursor’s local plugins directory](docs/plugins.md#cursor) |
| OpenCode | [Configure the skill catalog](docs/plugins.md#opencode) |
| Kiro | [Import the repository as a Power](docs/plugins.md#kiro) |
| Google Antigravity | [Install the plugin from GitHub](docs/plugins.md#google-antigravity) |

A plain `git clone https://github.com/soumyachk101/contextkiln.git` downloads the source and [offline Workshop](#open-the-workshop). It does not install skills on its own.

### Try the Web Proof kit

The GitHub catalog adds **Web Proof** for modern browser features, fact-checking, and layered storytelling. Install the three skills together and choose your editor in the prompt:

```sh
npx skills@1.11.0 add soumyachk101/contextkiln --skill native-upgrade claim-ledger layered-story
```

Try this in an existing app: “Use native-upgrade to simplify this overlay without changing keyboard behavior. Use claim-ledger to show which supported browsers still need the fallback.”

[What informed these skills](docs/skill-references.md)

## Open the Workshop

Open [explorer/index.html](explorer/index.html) from a local checkout or extracted download. The Workshop runs in your browser without a server or account. Filter the full catalog, read the exact skill instructions, load a field kit, or build your own and copy its install command.

Try **Resilience** for a feature that has to handle slow requests, offline edits and longer translated labels. Replace one skill with **keyboard-path** to focus on how users recover from an error. Copied commands are project-scoped; the page does not run them.

[Workshop guide](explorer/README.md)

## Field kits

Each kit groups three related skills. Installing three skills doesn't run them or change what the agent can access.

| Kit | When to use it | Skills |
| --- | --- | --- |
| **debug** | Reproduce a bug and show what the fix protects. | [bug-repro](skills/bug-repro/SKILL.md) · [test-matrix](skills/test-matrix/SKILL.md) · [release-evidence](skills/release-evidence/SKILL.md) |
| **refine** | Check one interaction by sight and by keyboard. | [design-audit](skills/design-audit/SKILL.md) · [keyboard-path](skills/keyboard-path/SKILL.md) · [motion-review](skills/motion-review/SKILL.md) |
| **explore** | Compare design directions in a working preview. | [art-direction](skills/art-direction/SKILL.md) · [prototypes](skills/prototypes/SKILL.md) · [tweak-panel](skills/tweak-panel/SKILL.md) |
| **feedback** | Turn a recorded review into a brief and a project rule. | [video-notes](skills/video-notes/SKILL.md) · [rewrite](skills/rewrite/SKILL.md) · [lessons](skills/lessons/SKILL.md) |
| **evolve** | Change an API without losing compatibility or speed. | [api-transition](skills/api-transition/SKILL.md) · [change-slices](skills/change-slices/SKILL.md) · [latency-budget](skills/latency-budget/SKILL.md) |
| **showcase** | Compare a build with its reference, check the docs and record a demo. | [match-reference](skills/match-reference/SKILL.md) · [quickstart-check](skills/quickstart-check/SKILL.md) · [feature-demo](skills/feature-demo/SKILL.md) |
| **handoff** | Sort incoming reports, review a diff and pass work to the next maintainer. | [issue-triage](skills/issue-triage/SKILL.md) · [change-review](skills/change-review/SKILL.md) · [review-handoff](skills/review-handoff/SKILL.md) |
| **resilience** | Check what happens when requests lag, networks drop or text changes. | [async-states](skills/async-states/SKILL.md) · [offline-recovery](skills/offline-recovery/SKILL.md) · [locale-fit](skills/locale-fit/SKILL.md) |
| **data** | Preview imports, replay an interrupted backfill and account for every record. | [import-preview](skills/import-preview/SKILL.md) · [backfill-replay](skills/backfill-replay/SKILL.md) · [data-reconcile](skills/data-reconcile/SKILL.md) |
| **pipeline** | Isolate flaky tests, explain build differences and check the package a user receives. | [flaky-test](skills/flaky-test/SKILL.md) · [build-drift](skills/build-drift/SKILL.md) · [package-surface](skills/package-surface/SKILL.md) |
| **web-proof** | Modernize one browser experience, verify its claims, and make the story readable without motion. | [native-upgrade](skills/native-upgrade/SKILL.md) · [claim-ledger](skills/claim-ledger/SKILL.md) · [layered-story](skills/layered-story/SKILL.md) |

**Find a skill without a network request.** From a checkout, the guide reads the catalog and prints a command for you to review. It never installs anything.

```sh
node scripts/kiln.mjs
node scripts/kiln.mjs find disappearing selection
node scripts/kiln.mjs data codex local
node scripts/kiln.mjs pipeline cursor local
node scripts/kiln.mjs refine cursor
node scripts/kiln.mjs keyboard-path codex
```

Append `--json` for scripts. [Local and pinned sources →](docs/plugins.md#pin-a-revision)

## Try the debug kit

Run the [search fixture](examples/search-race.mjs) in a checkout. No agent, packages or network required.

```sh
node examples/search-race.mjs
```

| Action | Before | After |
| --- | --- | --- |
| Reset while tea is loading. Tea arrives late. | tea | **(empty)** |
| Search tea, then coffee. Coffee arrives first. | tea | **coffee** |
| Search tea and let it finish. | tea | tea |

**Why the last row matters:** a fix that drops every result would pass the Reset check. It would also break ordinary searches.

The fixture controls response order without sleeps. It runs the same three checks with and without a request counter. Resetting or starting a new search invalidates earlier responses. This is a worked example of the debug kit's method, not a recording of a model run.

## Try the data kit

A job has five pending IDs. It processes two, removes them from the pending set, then asks for the next page at offset two. Which IDs did it just skip?

```sh
node examples/backfill.mjs
```

| Case | IDs written before | IDs written after |
| --- | --- | --- |
| Offset over a shrinking list | 1, 2, 5 | **1, 2, 3, 4, 5** |
| Restart after a write but before its checkpoint | 1, 2, 1, 2, 3, 4, 5 | **1, 2, 3, 4, 5** |
| Uninterrupted copy | 1, 2, 3, 4, 5 | 1, 2, 3, 4, 5 |

The first case switches to a stable ID cursor. The second makes repeated writes harmless by recording each ID once. The [fixture](examples/backfill.mjs) simulates both failures in memory with fixed inputs. It doesn't exercise a real database or promise crash safety.

## Start with the problem

| If you’re stuck here | Use | What you can hand to someone |
| --- | --- | --- |
| **The feedback is vague.** | [rewrite](skills/rewrite/SKILL.md) | A brief that preserves the ask, the constraints, and the finish line. |
| **The interface feels off.** | [design-audit](skills/design-audit/SKILL.md) | A ranked critique tied to what the user needs to do. |
| **The diff looks right but needs proof.** | [release-evidence](skills/release-evidence/SKILL.md) | A repeatable before/after check, with the gaps called out. |

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="assets/workflow.svg#still" />
    <img src="assets/workflow.svg" width="880" alt="ContextKiln workflow: start with intent, make an artifact, then check it against evidence" />
  </picture>
</p>

## Before and after

<img src="assets/before-after.svg" width="880" alt="Before: search resets and caching might be the cause. After: enter tea, open a result, press Back, expect tea to remain, investigate without editing." />

**Same bug report, more useful instructions.** The rewritten task defines the exact repro and protects the no-edit boundary. It does not promote a guess about caching into a diagnosis.

[Read both examples in text: prompt rewrite and visual reference check →](examples/before-after.md)

## Skill index

**Claude Code:** After [installing the ContextKiln plugin](docs/plugins.md#claude-code), run a command below in chat and add the task after it. Example:

```text
/contextkiln:bug-repro Reset the search before the results return. Find the shortest failing sequence without editing files.
```

**Codex, Cursor, OpenCode, and other tools:** Install the skill first, then choose it in your tool's skill picker or ask for it by name, such as `Use bug-repro to investigate this reset.` The slash commands below are for the **Claude Code plugin**, not shell commands or a universal editor syntax. Field kits install groups of skills; invoke the individual skills rather than a kit name.

| Skill | Claude Code command | When to use it | What it produces |
| --- | --- | --- | --- |
| [api-transition](skills/api-transition/SKILL.md) | `/contextkiln:api-transition` | Old and new clients will coexist. | A compatibility grid, rollout order and rollback check. |
| [art-direction](skills/art-direction/SKILL.md) | `/contextkiln:art-direction` | A new feature needs a visual direction of its own. | A direction grounded in the audience, content, and constraints. |
| [async-states](skills/async-states/SKILL.md) | `/contextkiln:async-states` | A UI changes while work is pending. | A state map and checks for two transitions that could break. |
| [backfill-replay](skills/backfill-replay/SKILL.md) | `/contextkiln:backfill-replay` | A batch job has to resume after interruption. | A replay showing which writes survive and which might run twice. |
| [bug-repro](skills/bug-repro/SKILL.md) | `/contextkiln:bug-repro` | A functional bug is hard to repeat. | A failing sequence and the nearest working case. |
| [build-drift](skills/build-drift/SKILL.md) | `/contextkiln:build-drift` | Two builds of one revision have different checksums. | The first differing layer, from file contents to archive metadata. |
| [change-review](skills/change-review/SKILL.md) | `/contextkiln:change-review` | A diff needs a correctness review, not more polish. | Reachable failures with concrete triggers and impact. |
| [change-slices](skills/change-slices/SKILL.md) | `/contextkiln:change-slices` | A scoped feature needs a small first step. | Independently checkable slices with behavior-first test cases. |
| [claim-ledger](skills/claim-ledger/SKILL.md) | `/contextkiln:claim-ledger` | A technical recommendation depends on conflicting sources or an old benchmark. | A claim-by-claim evidence table with scope and unresolved questions. |
| [data-reconcile](skills/data-reconcile/SKILL.md) | `/contextkiln:data-reconcile` | Row counts match but records look wrong. | A key-level breakdown of missing, extra, repeated and changed rows. |
| [design-audit](skills/design-audit/SKILL.md) | `/contextkiln:design-audit` | A screen feels generic or hard to scan. | A ranked critique tied to one task, with concrete fixes. |
| [feature-demo](skills/feature-demo/SKILL.md) | `/contextkiln:feature-demo` | A release needs one clear visual demonstration. | A labeled still or walkthrough, with a reduced-motion version. |
| [flaky-test](skills/flaky-test/SKILL.md) | `/contextkiln:flaky-test` | A failed test passes on retry. | A controlled comparison with actual failure counts and a stop rule. |
| [import-preview](skills/import-preview/SKILL.md) | `/contextkiln:import-preview` | Two distinct IDs might turn into the same number. | A field-by-field comparison of source tokens and import decisions. |
| [issue-triage](skills/issue-triage/SKILL.md) | `/contextkiln:issue-triage` | Separate reports may describe the same failure. | Evidence-backed groups and the next useful check. |
| [keyboard-path](skills/keyboard-path/SKILL.md) | `/contextkiln:keyboard-path` | A dialog or error leaves the keyboard user stranded. | A key sequence and the expected and observed focus destinations. |
| [latency-budget](skills/latency-budget/SKILL.md) | `/contextkiln:latency-budget` | A faster response still feels slow. | A measured interval from action to usable result, with limits. |
| [layered-story](skills/layered-story/SKILL.md) | `/contextkiln:layered-story` | Scrolling should show how parts of a scene relate. | A scene sheet, static fallback, and checks at the busiest frames. |
| [lessons](skills/lessons/SKILL.md) | `/contextkiln:lessons` | The same correction keeps coming up. | A proposed project rule with a check and an exception. |
| [locale-fit](skills/locale-fit/SKILL.md) | `/contextkiln:locale-fit` | Translated labels or formatted values may break a task. | Layout and meaning checks across specific locales. |
| [match-reference](skills/match-reference/SKILL.md) | `/contextkiln:match-reference` | A screenshot explains the goal better than words. | A side-by-side check without copying the other product’s identity. |
| [motion-review](skills/motion-review/SKILL.md) | `/contextkiln:motion-review` | An interaction feels slow, jumpy, or hard to interrupt. | Reproducible motion findings, including keyboard and reduced-motion checks. |
| [native-upgrade](skills/native-upgrade/SKILL.md) | `/contextkiln:native-upgrade` | A custom interaction might be simpler with a native browser feature. | A supported-runtime decision and the same checks for the native and fallback paths. |
| [offline-recovery](skills/offline-recovery/SKILL.md) | `/contextkiln:offline-recovery` | Local changes must survive reconnect and restart. | Replay evidence for durability, retries and duplicates. |
| [package-surface](skills/package-surface/SKILL.md) | `/contextkiln:package-surface` | A CLI works in the repository but fails for a user. | An archive inventory and a consumer check that exercises real packaged data. |
| [prototypes](skills/prototypes/SKILL.md) | `/contextkiln:prototypes` | You need to try competing directions. | Runnable alternatives, the same test for each, and a tradeoff. |
| [quickstart-check](skills/quickstart-check/SKILL.md) | `/contextkiln:quickstart-check` | Setup works only on the author's machine. | A clean-project replay and the first missing step. |
| [release-evidence](skills/release-evidence/SKILL.md) | `/contextkiln:release-evidence` | A PR is ready for a reviewer to check the claim. | Pinned before/after observations, a control case, and explicit gaps. |
| [review-handoff](skills/review-handoff/SKILL.md) | `/contextkiln:review-handoff` | Someone else needs to resume unfinished work. | Exact state, verified checks and a next step with a stop rule. |
| [rewrite](skills/rewrite/SKILL.md) | `/contextkiln:rewrite` | You know what went wrong but the request is messy. | One paste-ready task with an explicit finish line. |
| [test-matrix](skills/test-matrix/SKILL.md) | `/contextkiln:test-matrix` | The list of possible cases is too long. | A focused set of checks, each tied to a distinct risk. |
| [tweak-panel](skills/tweak-panel/SKILL.md) | `/contextkiln:tweak-panel` | A change is easier to feel than to describe. | Reversible live controls in a development preview. |
| [video-notes](skills/video-notes/SKILL.md) | `/contextkiln:video-notes` | A screen recording contains the real feedback. | Timestamped observations and actionable follow-ups. |

## Installer benchmark

<p align="center"><img src="benchmarks/results.svg" width="880" alt="Median CLI time: discovery 0.545 seconds, single-skill install 0.607 seconds, full pack install 0.673 seconds" /></p>

**30-skill snapshot: 27/27 local runs passed.** Nine measured runs per task after warm-up, using Skills CLI 1.11.0, a warm npm cache, and a fresh temporary project for each run. The timings include CLI startup and exclude downloads. This measures installer overhead, not model quality or agent execution speed.

<details>
<summary><strong>Payload size and how to reproduce</strong></summary>

<img src="benchmarks/footprint.svg" width="880" alt="Instruction file sizes for the 30-skill benchmark snapshot; 68,769 bytes total" />

```sh
npx --yes skills@1.11.0 --version
node benchmarks/run.mjs
```

[Raw timings and environment](benchmarks/results.json) · [Benchmark script](benchmarks/run.mjs)

</details>

## Compatibility

The same [Agent Skills](https://agentskills.io/specification) files power the portable install and native packages. The [portable checks](scripts/check-installs.mjs) verify installed files, not editor behavior. Codex CLI 0.172.0-alpha.2 installed the local 1.4.0 plugin in an isolated home. All 30 skill files in that snapshot matched the source. Claude Code was tested on an earlier pack. Cursor, Kiro and Antigravity have native package configurations; OpenCode has a skill catalog. These checks did not run a model or exercise an editor UI.

Video, screenshot comparison, and live UI controls need corresponding tool access. Every skill has a fallback. [See installation routes](docs/plugins.md) or use the optional [project brief](examples/project-brief.md) to carry context between sessions.

[ContextKiln mark](assets/icon.png) · [Original kiln artwork](assets/kiln.webp)

## License

ContextKiln is available under the [MIT License](LICENSE). Third-party dependencies retain their own licenses.

<sub>Independent workflows inspired by <a href="https://x.com/0xCodila/status/2132494572479541686">Codila’s illustrated recap</a>. Not an official product of the companies mentioned there.</sub>
