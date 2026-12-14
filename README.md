# ContextKiln

<picture>
  <source media="(max-width: 600px)" srcset="assets/cover-mobile.svg" />
  <img src="assets/cover.svg" width="880" alt="Make the work checkable. ContextKiln: twelve skills, one shared catalog." />
</picture>

A field guide for coding agents, in twelve installable skills. **Use one when you need it.** There’s no mandatory setup workflow or background service.

[Install](#install) · [Before / after](#before-and-after) · [Skill index](#skill-index) · [Benchmark](#installer-benchmark)

## Install

From your project folder (Node.js 22.20+):

```sh
npx skills add soumyachk101/contextkiln
```

Or start with just one skill:

```sh
npx skills add soumyachk101/contextkiln \
  --skill release-evidence -a codex
```

[Native plugin commands and compatibility →](docs/plugins.md)

<details>
<summary>Install the whole pack across the six target agents</summary>

```sh
npx skills add soumyachk101/contextkiln --skill '*' \
  -a claude-code codex cursor opencode kiro-cli antigravity
```

Install one route per tool to avoid duplicate skills. Project scope is the default. Add `-g` only for a user-wide install.

</details>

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
| [motion-review](skills/motion-review/SKILL.md) | An interaction feels slow, jumpy, or hard to interrupt. | Reproducible motion findings, including keyboard and reduced-motion checks. |

### Engineering and release

| Skill | Reach for it when… | Result |
| --- | --- | --- |
| [change-slices](skills/change-slices/SKILL.md) | A scoped feature needs a small first step. | Independently checkable slices with behavior-first test cases. |
| [release-evidence](skills/release-evidence/SKILL.md) | A PR is ready for a reviewer to check the claim. | Pinned before/after observations, a control case, and explicit gaps. |

## Installer benchmark

<p align="center"><img src="benchmarks/results.svg" width="880" alt="Median CLI time: discovery 0.832 seconds, single-skill install 0.879 seconds, full pack install 0.785 seconds" /></p>

**27/27 local runs passed.** Nine measured runs per task after warm-up, using Skills CLI 1.11.0, a warm npm cache, and a fresh temporary project for each run. The timings include CLI startup and exclude downloads. This measures installer overhead, not model quality or agent execution speed.

<details>
<summary><strong>Payload size and how to reproduce</strong></summary>

<img src="benchmarks/footprint.svg" width="880" alt="Instruction file sizes for all twelve ContextKiln skills; 30,131 bytes total" />

```sh
npx --yes skills@1.11.0 --version
node benchmarks/run.mjs
```

[Raw timings and environment](benchmarks/results.json) · [Benchmark script](benchmarks/run.mjs)

</details>

## Compatibility

The same [Agent Skills](https://agentskills.io/specification) files power the portable install and native packages. **Claude Code and Codex CLI installs were tested.** Cursor, Kiro, and Antigravity have native package configurations; OpenCode has a skill catalog. The native clients for those four weren’t run.

Video, screenshot comparison, and live UI controls need corresponding tool access. Every skill has a fallback. [See installation routes](docs/plugins.md) or use the optional [project brief](examples/project-brief.md) to carry context between sessions.

[ContextKiln mark](assets/icon.png) · [Original kiln artwork](assets/kiln.webp)

<sub>Independent workflows inspired by <a href="https://x.com/0xCodila/status/2132494572479541686">Codila’s illustrated recap</a>. Not an official product of the companies mentioned there.</sub>
