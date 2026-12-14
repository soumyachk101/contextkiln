<div align="center">
  <img src="assets/logo.webp" width="88" height="88" alt="" />
  <h1>ContextKiln</h1>
  <p><strong>Turn rough intent into work you can check.</strong></p>
  <p>Six practical workflows for AI coding agents. Pick one for the job in front of you.</p>
  <p><a href="#install">Install</a> · <a href="#the-six-skills">Skills</a> · <a href="#before-and-after">Before / after</a> · <a href="#benchmark">Benchmark</a></p>
  <img src="assets/kiln.webp" width="880" alt="Glowing kiln aperture in black ceramic, with copper light cutting through the opening" />
</div>

## Install

From the project where you want the skills (Node.js 22.20+):

```sh
npx skills add soumyachk101/contextkiln
```

<details>
<summary><strong>Pick one skill or install the whole pack</strong></summary>

```sh
# One skill for one agent
npx skills add soumyachk101/contextkiln --skill match-reference -a codex

# All six skills for these six agent targets
npx skills add soumyachk101/contextkiln --skill '*' \
  -a claude-code codex cursor opencode kiro-cli antigravity
```

Project scope is the default. Use `-g` only if you want the skills across projects.

</details>

### Native plugins

| Tool | Install route |
| --- | --- |
| **Claude Code** · **Codex CLI** | Native marketplace packages. Both CLI installs verified. |
| **Cursor** · **Kiro** · **Antigravity** | Native plugin or Power packaging. See tool-specific setup; not run in the editors. |
| **OpenCode** | Built-in skill catalog, with no JavaScript hook. |

[Native install commands, manifests, and local validation →](docs/plugins.md)

Pick one install route per tool to avoid duplicate skills. These packages aren’t listed in a public plugin store.

## The six skills

| Skill | Reach for it when… | Result |
| --- | --- | --- |
| [rewrite](skills/rewrite/SKILL.md) | You know what went wrong but the request is messy. | One paste-ready task with an explicit finish line. |
| [prototypes](skills/prototypes/SKILL.md) | You need to try competing directions. | Runnable alternatives, the same test for each, and a tradeoff. |
| [match-reference](skills/match-reference/SKILL.md) | A screenshot explains the goal better than words. | A side-by-side check without copying the other product’s identity. |
| [video-notes](skills/video-notes/SKILL.md) | A screen recording contains the real feedback. | Timestamped observations and actionable follow-ups. |
| [tweak-panel](skills/tweak-panel/SKILL.md) | A change is easier to feel than to describe. | Reversible live controls in a development preview. |
| [lessons](skills/lessons/SKILL.md) | The same correction keeps coming up. | A proposed project rule with a check and an exception. |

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

## Benchmark

<p align="center"><img src="benchmarks/results.svg" width="880" alt="Median CLI time: discovery 1.124 seconds, single-skill install 1.115 seconds, six-target pack install 1.320 seconds" /></p>

**27/27 local runs passed.** Nine measured runs per task after warm-up, using Skills CLI 1.11.0, a warm npm cache, and a fresh temporary project for each run. The timings include CLI startup and exclude downloads. This measures installer overhead, not model quality or agent execution speed.

<details>
<summary><strong>Payload size and how to reproduce</strong></summary>

<img src="benchmarks/footprint.svg" width="880" alt="Instruction file sizes for all six ContextKiln skills; 14,716 bytes total" />

```sh
npx --yes skills@1.11.0 --version
node benchmarks/run.mjs
```

[Raw timings and environment](benchmarks/results.json) · [Benchmark script](benchmarks/run.mjs)

</details>

## Compatibility

All six workflows use the [Agent Skills format](https://agentskills.io/specification). Native plugin files package the same skills; they do not start background workers or add MCP servers. [Other installer targets](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) can use the portable skills.

Media analysis needs access to the recording, visual checks need a renderer, and a live panel needs a runnable app. Each skill says how to proceed when those capabilities are missing. For shared project context, start with the optional [project brief](examples/project-brief.md); nothing edits your project instructions automatically.

<p><a href="assets/icon.png">Download the ContextKiln mark (PNG)</a></p>

<sub>Independent workflows inspired by <a href="https://x.com/0xCodila/status/2132494572479541686">Codila’s illustrated recap</a>. Not an official product of the companies mentioned there.</sub>
