# ContextKiln

Six portable skills for turning a rough idea into something you can compare, try, and verify. Use one skill for a specific job; there is no required project setup ritual.

## Install

With Node.js 22.20 or later, run this from the project where you want the skills:

```sh
npx skills add soumyachk101/contextkiln
```

The installer lets you choose skills and coding agents. To install the whole pack for the six target tools:

```sh
npx skills add soumyachk101/contextkiln --skill '*' -a claude-code codex cursor opencode kiro-cli antigravity
```

To install just one:

```sh
npx skills add soumyachk101/contextkiln --skill match-reference -a codex
```

Project scope is the default. Add `-g` only if you want the skills available across projects.

## Choose a skill

| Skill | Try asking |
| --- | --- |
| [rewrite](skills/rewrite/SKILL.md) | “Turn this messy feedback into a brief without losing any requirements.” |
| [prototypes](skills/prototypes/SKILL.md) | “Give me three meaningfully different ways to test the onboarding flow.” |
| [match-reference](skills/match-reference/SKILL.md) | “Match the density and hierarchy in this screenshot, but keep our brand.” |
| [video-notes](skills/video-notes/SKILL.md) | “Turn this recording into a timestamped list of UI bugs.” |
| [tweak-panel](skills/tweak-panel/SKILL.md) | “Let me tune this animation in development without editing code every time.” |
| [lessons](skills/lessons/SKILL.md) | “Turn that recurring correction into a proposed project rule.” |

If a project needs context that survives across sessions, start with the optional [project brief](examples/project-brief.md). Installing skills does not create or update project instructions.

## Compatibility

ContextKiln uses the [Agent Skills format](https://agentskills.io/specification), not a native marketplace plugin. See the [installer's supported targets](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) for other agents. Invoke a skill by name using the tool's own skill selector, or ask for it explicitly. Kiro CLI custom agents may need a skill resource entry.

The pack contains instruction files, not a background service. Capabilities vary: media analysis requires access to the recording, screenshot comparison requires a way to render or view the UI, and a live tweak panel requires a runnable app. Individual skills explain what to do without those capabilities.

## Inspiration

The six workflows were inspired by [Codila’s illustrated recap](https://x.com/0xCodila/status/2132494572479541686). ContextKiln is an independent implementation, not an official toolkit from the people or companies mentioned in the recap.
