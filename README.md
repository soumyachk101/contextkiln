# ContextKiln

<picture>
  <source media="(max-width: 600px)" srcset="assets/cover-mobile.svg" />
  <img src="assets/cover.svg" width="880" alt="Make the work checkable. ContextKiln: 18 skills, 6 field kits." />
</picture>

**18 skills, 6 field kits for coding agents.** Pick a single workflow or a set of three for the job at hand. Each skill lives in a readable Markdown file. Nothing runs in the background.

[Install](#install) · [Field kits](#field-kits) · [Run a demo](#try-the-debug-kit) · [Skill index](#skill-index) · [Benchmark](#installer-benchmark)

## Install

These commands use the default branch. For a branch preview, [install from your checkout](docs/plugins.md#pin-a-revision).

Search results keep coming back after you hit Reset? Start with the **debug** kit. From your project folder (Node.js 22.20+):

```sh
npx skills@1.11.0 add soumyachk101/contextkiln --skill bug-repro test-matrix release-evidence -a codex
```

Ask your agent: “Use bug-repro. Search for tea, reset before the results arrive, then wait. Show me the shortest failing case and a normal search that still works. Don't edit anything.”

Or pick just one skill:

```sh
npx skills@1.11.0 add soumyachk101/contextkiln --skill keyboard-path -a cursor
```

[Pin a revision or install from a checkout](docs/plugins.md#pin-a-revision) · [Native plugin commands](docs/plugins.md#claude-code)

<details>
<summary>Browse the catalog or install across all six target agents</summary>

```sh
npx skills@1.11.0 add soumyachk101/contextkiln --list
npx skills@1.11.0 add soumyachk101/contextkiln --skill '*' -a claude-code codex cursor opencode kiro-cli antigravity
```

Install one route per tool to avoid duplicate skills. Project scope is the default. Add `-g` only for a user-wide install.

</details>

## Field kits

Each kit is a shortlist, not a pipeline. Installing three skills doesn't run them or change what the agent can access.

| Kit | When to use it | Skills |
| --- | --- | --- |
| **debug** | Reproduce a bug and show what the fix protects. | [bug-repro](skills/bug-repro/SKILL.md) · [test-matrix](skills/test-matrix/SKILL.md) · [release-evidence](skills/release-evidence/SKILL.md) |
| **refine** | Check one interaction by sight and by keyboard. | [design-audit](skills/design-audit/SKILL.md) · [keyboard-path](skills/keyboard-path/SKILL.md) · [motion-review](skills/motion-review/SKILL.md) |
| **explore** | Compare design directions in a working preview. | [art-direction](skills/art-direction/SKILL.md) · [prototypes](skills/prototypes/SKILL.md) · [tweak-panel](skills/tweak-panel/SKILL.md) |
| **feedback** | Turn a recorded review into a brief and a project rule. | [video-notes](skills/video-notes/SKILL.md) · [rewrite](skills/rewrite/SKILL.md) · [lessons](skills/lessons/SKILL.md) |
| **evolve** | Change an API without losing compatibility or speed. | [api-transition](skills/api-transition/SKILL.md) · [change-slices](skills/change-slices/SKILL.md) · [latency-budget](skills/latency-budget/SKILL.md) |
| **showcase** | Compare a build with its reference, check the docs and record a demo. | [match-reference](skills/match-reference/SKILL.md) · [quickstart-check](skills/quickstart-check/SKILL.md) · [feature-demo](skills/feature-demo/SKILL.md) |

**Find a skill without a network request.** From a checkout, the guide reads the catalog and prints a command for you to review. It never installs anything.

```sh
node scripts/kiln.mjs
node scripts/kiln.mjs find stale state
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

### Core workflows

| Skill | Reach for it when… | Result |
| --- | --- | --- |
| [rewrite](skills/rewrite/SKILL.md) | You know what went wrong but the request is messy. | One paste-ready task with an explicit finish line. |
| [prototypes](skills/prototypes/SKILL.md) | You need to try competing directions. | Runnable alternatives, the same test for each, and a tradeoff. |
| [match-reference](skills/match-reference/SKILL.md) | A screenshot explains the goal better than words. | A side-by-side check without copying the other product’s identity. |
| [video-notes](skills/video-notes/SKILL.md) | A screen recording contains the real feedback. | Timestamped observations and actionable follow-ups. |
| [tweak-panel](skills/tweak-panel/SKILL.md) | A change is easier to feel than to describe. | Reversible live controls in a development preview. |
| [lessons](skills/lessons/SKILL.md) | The same correction keeps coming up. | A proposed project rule with a check and an exception. |

### Design and demos

| Skill | Reach for it when… | Result |
| --- | --- | --- |
| [design-audit](skills/design-audit/SKILL.md) | A screen feels generic or hard to scan. | A ranked critique tied to one task, with concrete fixes. |
| [art-direction](skills/art-direction/SKILL.md) | A new feature needs a visual direction of its own. | A direction grounded in the audience, content, and constraints. |
| [feature-demo](skills/feature-demo/SKILL.md) | A release needs one clear visual demonstration. | A labeled still or walkthrough, with a reduced-motion version. |
| [keyboard-path](skills/keyboard-path/SKILL.md) | A dialog or error leaves the keyboard user stranded. | A key sequence and the expected and observed focus destinations. |
| [motion-review](skills/motion-review/SKILL.md) | An interaction feels slow, jumpy, or hard to interrupt. | Reproducible motion findings, including keyboard and reduced-motion checks. |

### Engineering and release

| Skill | Reach for it when… | Result |
| --- | --- | --- |
| [bug-repro](skills/bug-repro/SKILL.md) | A functional bug is hard to repeat. | A failing sequence and the nearest working case. |
| [test-matrix](skills/test-matrix/SKILL.md) | The list of possible cases is too long. | A focused set of checks, each tied to a distinct risk. |
| [api-transition](skills/api-transition/SKILL.md) | Old and new clients will coexist. | A compatibility grid, rollout order and rollback check. |
| [latency-budget](skills/latency-budget/SKILL.md) | A faster response still feels slow. | A measured interval from action to usable result, with limits. |
| [quickstart-check](skills/quickstart-check/SKILL.md) | Setup works only on the author's machine. | A clean-project replay and the first missing step. |
| [change-slices](skills/change-slices/SKILL.md) | A scoped feature needs a small first step. | Independently checkable slices with behavior-first test cases. |
| [release-evidence](skills/release-evidence/SKILL.md) | A PR is ready for a reviewer to check the claim. | Pinned before/after observations, a control case, and explicit gaps. |

## Installer benchmark

<p align="center"><img src="benchmarks/results.svg" width="880" alt="Median CLI time: discovery 0.496 seconds, single-skill install 0.543 seconds, full pack install 0.570 seconds" /></p>

**18-skill snapshot: 27/27 local runs passed.** Nine measured runs per task after warm-up, using Skills CLI 1.11.0, a warm npm cache, and a fresh temporary project for each run. The timings include CLI startup and exclude downloads. This measures installer overhead, not model quality or agent execution speed.

<details>
<summary><strong>Payload size and how to reproduce</strong></summary>

<img src="benchmarks/footprint.svg" width="880" alt="Instruction file sizes for all 18 ContextKiln skills; 43,387 bytes total" />

```sh
npx --yes skills@1.11.0 --version
node benchmarks/run.mjs
```

[Raw timings and environment](benchmarks/results.json) · [Benchmark script](benchmarks/run.mjs)

</details>

## Compatibility

The same [Agent Skills](https://agentskills.io/specification) files power the portable install and native packages. The [portable checks](scripts/check-installs.mjs) verify installed files, not editor behavior. Codex CLI 0.172.0-alpha.2 installed the local 1.2.0 plugin with all 18 skills. Claude Code was tested on an earlier pack. Cursor, Kiro and Antigravity have native package configurations; OpenCode has a skill catalog. These checks did not run a model or exercise an editor UI.

Video, screenshot comparison, and live UI controls need corresponding tool access. Every skill has a fallback. [See installation routes](docs/plugins.md) or use the optional [project brief](examples/project-brief.md) to carry context between sessions.

[ContextKiln mark](assets/icon.png) · [Original kiln artwork](assets/kiln.webp)

<sub>Independent workflows inspired by <a href="https://x.com/0xCodila/status/2132494572479541686">Codila’s illustrated recap</a>. Not an official product of the companies mentioned there.</sub>
