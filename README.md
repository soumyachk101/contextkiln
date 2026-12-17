<h1 align="center">
  <picture>
    <source media="(max-width: 600px)" srcset="https://raw.githubusercontent.com/soumyachk101/contextkiln/main/assets/cover-mobile.webp" />
    <img src="https://raw.githubusercontent.com/soumyachk101/contextkiln/main/assets/cover.webp" width="100%" alt="ContextKiln" />
  </picture>
</h1>

<p align="center">
  <a href="https://www.npmjs.com/package/contextkiln"><img src="https://img.shields.io/npm/v/contextkiln?label=npm&amp;labelColor=0b2030&amp;color=ff873e" alt="npm version" /></a>
  <a href="https://www.npmjs.com/package/contextkiln?activeTab=versions"><img src="https://img.shields.io/npm/dw/contextkiln?label=downloads&amp;labelColor=0b2030&amp;color=ffc979" alt="Weekly npm downloads" /></a>
  <a href="https://github.com/soumyachk101/contextkiln/blob/main/LICENSE"><img src="https://img.shields.io/npm/l/contextkiln?label=license&amp;labelColor=0b2030&amp;color=ffe6bc" alt="MIT license" /></a>
</p>

<img align="right" src="https://raw.githubusercontent.com/soumyachk101/contextkiln/main/assets/logo.webp" width="72" alt="" />

**33 skills, 11 field kits, 79 install targets.** ContextKiln gives coding agents reusable Markdown instructions. Reproduce a bug, test a keyboard interaction or find the records a migration skipped. Each skill includes a prompt and a way to check the result.

[Install](#install) · [Chat commands](#chat-commands) · [Supported tools](#supported-tools) · [Field kits](#field-kits) · [Skill index](#skill-index) · [Workshop](#open-the-workshop)

## Install

Run this in your project's terminal with **Node.js 22.20 or later**.

```sh
npx contextkiln
```

1. **Choose the work.** Enter `bug-repro` for one skill or `debug` for the whole kit.
2. **Choose your tools.** Type `?` for the full list or `/gemini` to search. Enter one or more IDs, such as `gemini-cli,github-copilot,windsurf`.
3. **Review the files.** Press Enter for **Project**, check the paths, then type `install`. Press Enter at confirmation to cancel.

Start a new session in your coding agent. For a search box with stale results, paste this into **chat**.

> Use bug-repro. Search for tea and press Reset before the results arrive. Compare with a normal search. Show the shortest failing sequence without editing files.

Expect a short replay and a comparison with a working search. If the agent can't run the app, ask which checks remain unverified. [Run the example yourself](#try-the-debug-kit).

## Chat commands

Use the **skill ID** in chat. A kit such as `debug` installs three skills. It has no `/debug` command of its own. Choose one of the following routes for your tool.

| Where you work | What to type after installation |
| --- | --- |
| [Claude Code](https://code.claude.com/docs/en/skills) with individual files | `/bug-repro Compare Reset with a normal search.` |
| [Claude Code plugin](https://github.com/soumyachk101/contextkiln/blob/main/docs/plugins.md#claude-code) | `/contextkiln:bug-repro Compare Reset with a normal search.` |
| [Codex CLI or IDE extension](https://learn.chatgpt.com/docs/build-skills) | Type `/skills` to browse or mention `$bug-repro` followed by your task. |
| [GitHub Copilot in VS Code](https://code.visualstudio.com/docs/agent-customization/agent-skills) or [Cline](https://docs.cline.bot/customization/skills) | Type `/` and choose `bug-repro` if the skill appears in the menu. |
| [Gemini CLI](https://geminicli.com/docs/cli/skills/) | Run `/skills reload`, check `/skills list`, then ask to use `bug-repro`. |
| Cursor, [OpenCode](https://opencode.ai/docs/skills/) or another skill-aware agent | Select the installed skill in the tool's picker or write `Use bug-repro. Investigate the stale results.` |

**Skill missing?** Open the project where you installed it, check the printed folder and start a new session. In Gemini CLI, run `gemini skills list --all` from the project terminal. If Gemini reports an untrusted folder, review the project before deciding whether to trust it.

[All 33 slash commands](#skill-index) · [Copy a prompt for any skill](https://github.com/soumyachk101/contextkiln/blob/main/docs/commands.md) · [Native plugins](#native-plugins)

## Supported tools

The pinned Skills registry includes **53 tool-specific targets** and **26 shared-directory targets**, including `universal`. Some tools share a folder. The installer copies each skill once per destination.

```sh
npx contextkiln agents
```

<details>
<summary><strong>Find your tool and its exact install ID</strong></summary>

Use the ID with `--agent` or enter it in the picker. Eve and PromptScript support project installs only.

<!-- targets:start -->

**53 targets using tool-specific project paths**

| Tool | `--agent` ID |
| --- | --- |
| AdaL | `adal` |
| AiderDesk | `aider-desk` |
| AstrBot | `astrbot` |
| Augment | `augment` |
| Autohand Code CLI | `autohand-code` |
| Claude Code | `claude-code` |
| Code Studio | `codestudio` |
| CodeArts Agent | `codearts-agent` |
| CodeBuddy | `codebuddy` |
| Codemaker | `codemaker` |
| Command Code | `command-code` |
| Continue | `continue` |
| Cortex Code | `cortex` |
| Crush | `crush` |
| Devin for Terminal | `devin` |
| Eve (project only) | `eve` |
| ForgeCode | `forgecode` |
| Grok Build | `grok` |
| Hermes Agent | `hermes-agent` |
| IBM Bob | `bob` |
| iFlow CLI | `iflow-cli` |
| inference.sh | `inference-sh` |
| Jazz | `jazz` |
| Junie | `junie` |
| Kimchi | `kimchi` |
| Kiro CLI | `kiro-cli` |
| Kode | `kode` |
| Lingma | `lingma` |
| MCPJam | `mcpjam` |
| MiniMax Code | `minimax-code` |
| Mistral Vibe | `mistral-vibe` |
| Moxby | `moxby` |
| Mux | `mux` |
| Neovate | `neovate` |
| Ona | `ona` |
| OpenClaw | `openclaw` |
| OpenHands | `openhands` |
| Pochi | `pochi` |
| Posit Assistant | `posit-assistant` |
| Qoder | `qoder` |
| Qoder CN | `qoder-cn` |
| Qwen Code | `qwen-code` |
| Reasonix | `reasonix` |
| Roo Code | `roo` |
| Rovo Dev | `rovodev` |
| Tabnine CLI | `tabnine-cli` |
| Terramind | `terramind` |
| Tinycloud | `tinycloud` |
| Trae | `trae` |
| Trae CN | `trae-cn` |
| Windsurf | `windsurf` |
| ZCode | `zcode` |
| Zenflow | `zenflow` |

**26 targets using `.agents/skills`**

| Tool | `--agent` ID |
| --- | --- |
| Amp | `amp` |
| Antigravity | `antigravity` |
| Antigravity CLI | `antigravity-cli` |
| Cline | `cline` |
| Codex | `codex` |
| Cursor | `cursor` |
| Deep Agents | `deepagents` |
| Dexto | `dexto` |
| Droid | `droid` |
| Firebender | `firebender` |
| fx | `fx` |
| Gemini CLI | `gemini-cli` |
| GitHub Copilot | `github-copilot` |
| Goose | `goose` |
| Kilo Code | `kilo` |
| Kimi Code CLI | `kimi-code-cli` |
| Loaf | `loaf` |
| OpenCode | `opencode` |
| Pi | `pi` |
| PromptScript (project only) | `promptscript` |
| Replit | `replit` |
| Sarvam Code | `sarvam-code` |
| Universal | `universal` |
| Warp | `warp` |
| Zed | `zed` |
| Zencoder | `zencoder` |

<!-- targets:end -->

</details>

**Your tool isn't listed?** If it reads `.agents/skills/<name>/SKILL.md`, use the shared project directory.

```sh
npx contextkiln add bug-repro --agent universal
```

**No skill loader or terminal?** Open a skill in the [offline Workshop](#open-the-workshop) with **Read skill**.

- **Chat** — Choose **Copy instructions**, paste the text and add your task.
- **IDE or text editor** — Choose **Download .md**. Attach the file to your agent, import it as a prompt or follow it as a checklist. For example, attach `bug-repro.md` and ask “Use the attached steps to investigate why Reset brings back stale results.”

You can also copy the [Markdown instructions](https://github.com/soumyachk101/contextkiln/blob/main/skills/bug-repro/SKILL.md) from the first heading. These options require no plugin. Your host controls file access and which commands the agent can run.

<details>
<summary><strong>Terminal commands, direct installs and global scope</strong></summary>

| Task | Terminal command |
| --- | --- |
| List skills and kits | `npx contextkiln list` |
| Find a skill by topic | `npx contextkiln find checkpoint` |
| List target IDs | `npx contextkiln agents` |
| Check your CLI version | `npx contextkiln --version` |

Install a kit for Gemini CLI and review the paths before confirming.

```sh
npx contextkiln add debug --agent gemini-cli
```

Or install a single skill for Windsurf.

```sh
npx contextkiln add backfill-replay --agent windsurf
```

- **Global skills** — Type `global` at the picker's scope prompt, then `install global` to confirm.
- **Global CLI** — `npm install -g contextkiln` puts the command on your PATH. Install skills separately.
- **Pinned release** — `npx contextkiln@1.5.1` selects the [1.5.1 catalog](https://www.npmjs.com/package/contextkiln/v/1.5.1).

**From version 1.6.0** you can search tools, preview several destinations and print prompts from the terminal. To try these from a checkout, run `npm ci --ignore-scripts` once and replace `npx contextkiln` with `node bin/contextkiln.mjs`.

```sh
npx contextkiln agents copilot
npx contextkiln show debug
npx contextkiln prompt bug-repro
npx contextkiln add debug -a zed,windsurf --dry-run
```

[CLI reference and file safeguards](https://github.com/soumyachk101/contextkiln/blob/main/docs/npm-cli.md)

</details>

<details>
<summary><strong>Install from GitHub with the Skills CLI</strong></summary>

The [Skills CLI](https://github.com/vercel-labs/skills) fetches the default branch. Choose skills and editors in its prompts. Append `--global` for a user-wide install.

```sh
npx skills add soumyachk101/contextkiln
```

[Pin a reviewed commit or try a local checkout](https://github.com/soumyachk101/contextkiln/blob/main/docs/plugins.md#pin-a-revision). Choose one installation route per editor to avoid duplicates.

</details>

## Try the debug kit

![A magnifying glass over a bug, a test matrix and a verified result](https://raw.githubusercontent.com/soumyachk101/contextkiln/main/assets/debug.webp)

**Why do results come back after Reset?** A late response repopulates the results list after the user clears it. The `debug` kit splits the investigation into three questions.

1. [bug-repro](https://github.com/soumyachk101/contextkiln/blob/main/skills/bug-repro/SKILL.md) — Which order of events makes the bug appear?
2. [test-matrix](https://github.com/soumyachk101/contextkiln/blob/main/skills/test-matrix/SKILL.md) — What happens if a second search finishes first?
3. [release-evidence](https://github.com/soumyachk101/contextkiln/blob/main/skills/release-evidence/SKILL.md) — Does the fix still let a normal search finish?

[Download and extract the repository](https://github.com/soumyachk101/contextkiln/archive/refs/heads/main.zip), then run the [search example](https://github.com/soumyachk101/contextkiln/blob/main/examples/search-race.mjs) from its root. The script controls when each response arrives. It runs offline with Node.js alone.

```sh
node examples/search-race.mjs
```

| Action | Before | After |
| --- | --- | --- |
| Reset while tea is loading | tea | **(empty)** |
| Search for tea, then coffee. Coffee arrives first. | tea | **coffee** |
| Let tea finish normally | tea | tea |

The fix ignores responses from older requests. **The last row matters.** Dropping every response would pass the Reset check and break ordinary searches.

<details>
<summary><strong>Try the data kit on a backfill that skips rows</strong></summary>

A job processes IDs 1 and 2, removes them from the pending list, then skips the first two entries of the shorter list. Those entries are now 3 and 4.

```sh
node examples/backfill.mjs
```

| Case | Before | After |
| --- | --- | --- |
| Offset over pending rows | 1, 2, 5 | 1, 2, 3, 4, 5 |
| Restart before saving the checkpoint | 1, 2, 1, 2, 3, 4, 5 | 1, 2, 3, 4, 5 |
| Uninterrupted copy | 1, 2, 3, 4, 5 | 1, 2, 3, 4, 5 |

The [in-memory example](https://github.com/soumyachk101/contextkiln/blob/main/examples/backfill.mjs) demonstrates two fixes. A stable ID cursor prevents skipped rows. On restart, the job replays the last page and ignores IDs it already wrote.

> Use backfill-replay on the local fixture. Stop after a write but before the checkpoint. Show which IDs are missing or repeated after restart. Leave the database untouched.

</details>

## Field kits

Each kit installs three skills together. Choose the kit ID in the picker or follow a skill link to read its instructions.

| Kit | Task and skills |
| --- | --- |
| **debug** | Reproduce a bug and show what the fix protects.<br>[bug-repro](https://github.com/soumyachk101/contextkiln/blob/main/skills/bug-repro/SKILL.md) · [test-matrix](https://github.com/soumyachk101/contextkiln/blob/main/skills/test-matrix/SKILL.md) · [release-evidence](https://github.com/soumyachk101/contextkiln/blob/main/skills/release-evidence/SKILL.md) |
| **refine** | Check one interaction by sight and by keyboard.<br>[design-audit](https://github.com/soumyachk101/contextkiln/blob/main/skills/design-audit/SKILL.md) · [keyboard-path](https://github.com/soumyachk101/contextkiln/blob/main/skills/keyboard-path/SKILL.md) · [motion-review](https://github.com/soumyachk101/contextkiln/blob/main/skills/motion-review/SKILL.md) |
| **explore** | Compare design directions in a working preview.<br>[art-direction](https://github.com/soumyachk101/contextkiln/blob/main/skills/art-direction/SKILL.md) · [prototypes](https://github.com/soumyachk101/contextkiln/blob/main/skills/prototypes/SKILL.md) · [tweak-panel](https://github.com/soumyachk101/contextkiln/blob/main/skills/tweak-panel/SKILL.md) |
| **feedback** | Turn a recorded review into a brief and a project rule.<br>[video-notes](https://github.com/soumyachk101/contextkiln/blob/main/skills/video-notes/SKILL.md) · [rewrite](https://github.com/soumyachk101/contextkiln/blob/main/skills/rewrite/SKILL.md) · [lessons](https://github.com/soumyachk101/contextkiln/blob/main/skills/lessons/SKILL.md) |
| **evolve** | Change an API without losing compatibility or speed.<br>[api-transition](https://github.com/soumyachk101/contextkiln/blob/main/skills/api-transition/SKILL.md) · [change-slices](https://github.com/soumyachk101/contextkiln/blob/main/skills/change-slices/SKILL.md) · [latency-budget](https://github.com/soumyachk101/contextkiln/blob/main/skills/latency-budget/SKILL.md) |
| **showcase** | Compare a build with its reference, check the docs and record a demo.<br>[match-reference](https://github.com/soumyachk101/contextkiln/blob/main/skills/match-reference/SKILL.md) · [quickstart-check](https://github.com/soumyachk101/contextkiln/blob/main/skills/quickstart-check/SKILL.md) · [feature-demo](https://github.com/soumyachk101/contextkiln/blob/main/skills/feature-demo/SKILL.md) |
| **handoff** | Sort incoming reports, review a diff and pass work to the next maintainer.<br>[issue-triage](https://github.com/soumyachk101/contextkiln/blob/main/skills/issue-triage/SKILL.md) · [change-review](https://github.com/soumyachk101/contextkiln/blob/main/skills/change-review/SKILL.md) · [review-handoff](https://github.com/soumyachk101/contextkiln/blob/main/skills/review-handoff/SKILL.md) |
| **resilience** | Check what happens when requests lag, networks drop or text changes.<br>[async-states](https://github.com/soumyachk101/contextkiln/blob/main/skills/async-states/SKILL.md) · [offline-recovery](https://github.com/soumyachk101/contextkiln/blob/main/skills/offline-recovery/SKILL.md) · [locale-fit](https://github.com/soumyachk101/contextkiln/blob/main/skills/locale-fit/SKILL.md) |
| **data** | Preview imports, replay an interrupted backfill and account for every record.<br>[import-preview](https://github.com/soumyachk101/contextkiln/blob/main/skills/import-preview/SKILL.md) · [backfill-replay](https://github.com/soumyachk101/contextkiln/blob/main/skills/backfill-replay/SKILL.md) · [data-reconcile](https://github.com/soumyachk101/contextkiln/blob/main/skills/data-reconcile/SKILL.md) |
| **pipeline** | Isolate flaky tests, explain build differences and check the package a user receives.<br>[flaky-test](https://github.com/soumyachk101/contextkiln/blob/main/skills/flaky-test/SKILL.md) · [build-drift](https://github.com/soumyachk101/contextkiln/blob/main/skills/build-drift/SKILL.md) · [package-surface](https://github.com/soumyachk101/contextkiln/blob/main/skills/package-surface/SKILL.md) |
| **web-proof** | Modernize one browser experience, verify its claims, and make the story readable without motion.<br>[native-upgrade](https://github.com/soumyachk101/contextkiln/blob/main/skills/native-upgrade/SKILL.md) · [claim-ledger](https://github.com/soumyachk101/contextkiln/blob/main/skills/claim-ledger/SKILL.md) · [layered-story](https://github.com/soumyachk101/contextkiln/blob/main/skills/layered-story/SKILL.md) |

[See how a rough bug report becomes a reproducible task](https://github.com/soumyachk101/contextkiln/blob/main/examples/before-after.md) · [Sources for Web Proof](https://github.com/soumyachk101/contextkiln/blob/main/docs/skill-references.md)

## Skill index

In tools that offer skills as slash commands, type the short command and add your task. The second command in each row is for the **Claude Code plugin**. [See other chat formats](#chat-commands) or [browse the prompts by kit](https://github.com/soumyachk101/contextkiln/blob/main/docs/commands.md).

<details>
<summary><strong>All 33 slash commands and when to use them</strong></summary>

| Skills and chat commands |
| --- |
| [api-transition](https://github.com/soumyachk101/contextkiln/blob/main/skills/api-transition/SKILL.md) — Map which client versions work through a rollout and rollback.<br>`/api-transition` · `/contextkiln:api-transition` |
| [art-direction](https://github.com/soumyachk101/contextkiln/blob/main/skills/art-direction/SKILL.md) — Choose a visual direction that fits the audience and the task.<br>`/art-direction` · `/contextkiln:art-direction` |
| [async-states](https://github.com/soumyachk101/contextkiln/blob/main/skills/async-states/SKILL.md) — Trace what changes while a request is pending, cancelled or retried.<br>`/async-states` · `/contextkiln:async-states` |
| [backfill-replay](https://github.com/soumyachk101/contextkiln/blob/main/skills/backfill-replay/SKILL.md) — Replay an interrupted batch to expose skipped or repeated writes.<br>`/backfill-replay` · `/contextkiln:backfill-replay` |
| [bug-repro](https://github.com/soumyachk101/contextkiln/blob/main/skills/bug-repro/SKILL.md) — Find the shortest failing sequence and a nearby case that passes.<br>`/bug-repro` · `/contextkiln:bug-repro` |
| [build-drift](https://github.com/soumyachk101/contextkiln/blob/main/skills/build-drift/SKILL.md) — Locate the first difference between two builds of the same revision.<br>`/build-drift` · `/contextkiln:build-drift` |
| [change-review](https://github.com/soumyachk101/contextkiln/blob/main/skills/change-review/SKILL.md) — Show which inputs can trigger a regression in a diff.<br>`/change-review` · `/contextkiln:change-review` |
| [change-slices](https://github.com/soumyachk101/contextkiln/blob/main/skills/change-slices/SKILL.md) — Split a change into small steps, each with a test.<br>`/change-slices` · `/contextkiln:change-slices` |
| [claim-ledger](https://github.com/soumyachk101/contextkiln/blob/main/skills/claim-ledger/SKILL.md) — Match each technical claim to its sources and flag gaps.<br>`/claim-ledger` · `/contextkiln:claim-ledger` |
| [data-reconcile](https://github.com/soumyachk101/contextkiln/blob/main/skills/data-reconcile/SKILL.md) — Compare records by key when row counts look right.<br>`/data-reconcile` · `/contextkiln:data-reconcile` |
| [design-audit](https://github.com/soumyachk101/contextkiln/blob/main/skills/design-audit/SKILL.md) — Rank usability problems by their impact on one task.<br>`/design-audit` · `/contextkiln:design-audit` |
| [feature-demo](https://github.com/soumyachk101/contextkiln/blob/main/skills/feature-demo/SKILL.md) — Show one feature in a still or a short walkthrough.<br>`/feature-demo` · `/contextkiln:feature-demo` |
| [flaky-test](https://github.com/soumyachk101/contextkiln/blob/main/skills/flaky-test/SKILL.md) — Compare repeat runs with one variable changed at a time.<br>`/flaky-test` · `/contextkiln:flaky-test` |
| [import-preview](https://github.com/soumyachk101/contextkiln/blob/main/skills/import-preview/SKILL.md) — Check how the importer treats leading zeros, duplicate IDs and empty values.<br>`/import-preview` · `/contextkiln:import-preview` |
| [issue-triage](https://github.com/soumyachk101/contextkiln/blob/main/skills/issue-triage/SKILL.md) — Group reports that describe the same failure and choose the next check.<br>`/issue-triage` · `/contextkiln:issue-triage` |
| [keyboard-path](https://github.com/soumyachk101/contextkiln/blob/main/skills/keyboard-path/SKILL.md) — Trace focus through a task, including its error path.<br>`/keyboard-path` · `/contextkiln:keyboard-path` |
| [latency-budget](https://github.com/soumyachk101/contextkiln/blob/main/skills/latency-budget/SKILL.md) — Measure time from the user’s action to a usable result.<br>`/latency-budget` · `/contextkiln:latency-budget` |
| [layered-story](https://github.com/soumyachk101/contextkiln/blob/main/skills/layered-story/SKILL.md) — Plan a scrolling scene that also reads well without motion.<br>`/layered-story` · `/contextkiln:layered-story` |
| [lessons](https://github.com/soumyachk101/contextkiln/blob/main/skills/lessons/SKILL.md) — Turn a repeated correction into a project rule with a check.<br>`/lessons` · `/contextkiln:lessons` |
| [locale-fit](https://github.com/soumyachk101/contextkiln/blob/main/skills/locale-fit/SKILL.md) — Check long labels, dates and numbers across locales.<br>`/locale-fit` · `/contextkiln:locale-fit` |
| [match-reference](https://github.com/soumyachk101/contextkiln/blob/main/skills/match-reference/SKILL.md) — Turn a screenshot into visual checks that fit your product.<br>`/match-reference` · `/contextkiln:match-reference` |
| [motion-review](https://github.com/soumyachk101/contextkiln/blob/main/skills/motion-review/SKILL.md) — Find jumps, delays and interactions that are hard to interrupt.<br>`/motion-review` · `/contextkiln:motion-review` |
| [native-upgrade](https://github.com/soumyachk101/contextkiln/blob/main/skills/native-upgrade/SKILL.md) — Compare a browser feature with the current implementation and fallback.<br>`/native-upgrade` · `/contextkiln:native-upgrade` |
| [offline-recovery](https://github.com/soumyachk101/contextkiln/blob/main/skills/offline-recovery/SKILL.md) — Replay edits across disconnect, reconnect and restart.<br>`/offline-recovery` · `/contextkiln:offline-recovery` |
| [package-surface](https://github.com/soumyachk101/contextkiln/blob/main/skills/package-surface/SKILL.md) — Inspect the archive and test it from a clean consumer project.<br>`/package-surface` · `/contextkiln:package-surface` |
| [prototypes](https://github.com/soumyachk101/contextkiln/blob/main/skills/prototypes/SKILL.md) — Build alternatives and compare them on the same task.<br>`/prototypes` · `/contextkiln:prototypes` |
| [quickstart-check](https://github.com/soumyachk101/contextkiln/blob/main/skills/quickstart-check/SKILL.md) — Replay setup in a clean project and find the first missing step.<br>`/quickstart-check` · `/contextkiln:quickstart-check` |
| [release-evidence](https://github.com/soumyachk101/contextkiln/blob/main/skills/release-evidence/SKILL.md) — Give reviewers a repeatable before-and-after check and its limits.<br>`/release-evidence` · `/contextkiln:release-evidence` |
| [review-handoff](https://github.com/soumyachk101/contextkiln/blob/main/skills/review-handoff/SKILL.md) — Record what changed, what passed and where to resume.<br>`/review-handoff` · `/contextkiln:review-handoff` |
| [rewrite](https://github.com/soumyachk101/contextkiln/blob/main/skills/rewrite/SKILL.md) — Turn a rough request into a task with a clear finish line.<br>`/rewrite` · `/contextkiln:rewrite` |
| [test-matrix](https://github.com/soumyachk101/contextkiln/blob/main/skills/test-matrix/SKILL.md) — Choose a small set of cases that each cover a different risk.<br>`/test-matrix` · `/contextkiln:test-matrix` |
| [tweak-panel](https://github.com/soumyachk101/contextkiln/blob/main/skills/tweak-panel/SKILL.md) — Try reversible adjustments in a development preview.<br>`/tweak-panel` · `/contextkiln:tweak-panel` |
| [video-notes](https://github.com/soumyachk101/contextkiln/blob/main/skills/video-notes/SKILL.md) — Turn a recording into timestamped observations and next steps.<br>`/video-notes` · `/contextkiln:video-notes` |

</details>

## Open the Workshop

[Download the repository](https://github.com/soumyachk101/contextkiln/archive/refs/heads/main.zip), extract it, then open `explorer/index.html` in a browser. The Workshop lets you read skills offline, combine them across kits and copy an install command. It never runs the command.

Try loading `resilience` and swapping `locale-fit` for `keyboard-path` to check how a keyboard user recovers from a failed offline save.

For **This local checkout**, name the extracted folder `contextkiln` and put it next to your project. Run the copied command from your project. Choose **GitHub default branch** to skip the local folder setup.

<details>
<summary><strong>Browse from a terminal instead</strong></summary>

From the repository root, the offline guide can search the catalog and print an install command for review.

```sh
node scripts/kiln.mjs find disappearing selection
node scripts/kiln.mjs data codex local
```

Use `--json` for scripts. The guide never installs skills.

</details>

[Workshop guide](https://github.com/soumyachk101/contextkiln/blob/main/explorer/README.md) · [Project brief template](https://github.com/soumyachk101/contextkiln/blob/main/examples/project-brief.md)

## Native plugins

Use your editor’s own installation route if you want the full catalog. Choose one route per editor.

[Claude Code](https://github.com/soumyachk101/contextkiln/blob/main/docs/plugins.md#claude-code) · [Codex CLI](https://github.com/soumyachk101/contextkiln/blob/main/docs/plugins.md#codex-cli) · [Cursor](https://github.com/soumyachk101/contextkiln/blob/main/docs/plugins.md#cursor) · [OpenCode](https://github.com/soumyachk101/contextkiln/blob/main/docs/plugins.md#opencode) · [Kiro](https://github.com/soumyachk101/contextkiln/blob/main/docs/plugins.md#kiro) · [Google Antigravity](https://github.com/soumyachk101/contextkiln/blob/main/docs/plugins.md#google-antigravity)

For example, in a [Claude Code 2.1.275+ session](https://code.claude.com/docs/en/plugins/install), install the full plugin with one command.

```text
/plugin install contextkiln --marketplace soumyachk101/contextkiln
```

## Compatibility

The CLI reads the `skills@1.11.0` registry. The [installation checks](https://github.com/soumyachk101/contextkiln/blob/main/scripts/check-installs.mjs) run every kit through both installers in temporary projects. They check file paths and instructions. A successful copy does not verify a native editor session. Your agent needs access to the relevant tools to inspect screenshots, video or live previews.

<details>
<summary><strong>Local CLI checks and earlier installer benchmark</strong></summary>

### ContextKiln 1.6.0 on macOS

Each check used an isolated home and a local copy of the project. These checks cover installation and discovery. They did not run a model or an IDE chat session.

| CLI | Observed result |
| --- | --- |
| Claude Code 2.1.325 | Validated the plugin and reported it enabled. All 33 cached skill files matched the source. |
| Codex CLI 0.178.0 | Reported the plugin installed and enabled. All 33 cached skill files matched the source. |
| Gemini CLI 0.57.0 | Listed all 33 skills as enabled in a trusted project. The untrusted project skipped them. |
| OpenCode 1.18.34 | `opencode debug skill` returned all 33 names, descriptions and instruction bodies. |

### Installer benchmark

The [30-skill snapshot](https://github.com/soumyachk101/contextkiln/blob/main/benchmarks/results.json) recorded nine runs per task after warm-up. All 27 runs passed. Median times include Skills CLI 1.11.0 startup with a warm npm cache and a fresh project. They exclude downloads and agent execution.

| List skills | Install one skill | Install all 30 |
| --- | --- | --- |
| 0.545 s | 0.607 s | 0.673 s |

[Timing chart](https://github.com/soumyachk101/contextkiln/blob/main/benchmarks/results.svg) · [File sizes](https://github.com/soumyachk101/contextkiln/blob/main/benchmarks/footprint.svg) · [Run the benchmark on your checkout](https://github.com/soumyachk101/contextkiln/blob/main/benchmarks/run.mjs)

</details>

## Contributing

[Start with the contributor guide](https://github.com/soumyachk101/contextkiln/blob/main/CONTRIBUTING.md) to test an install, improve a skill or report a tool that can't find its files. For a bug report, include the tool ID, CLI version, operating system and the smallest example you can share.

## License

[MIT](https://github.com/soumyachk101/contextkiln/blob/main/LICENSE) © [Soumya Chakraborty](https://github.com/soumyachk101). Dependencies retain their own licenses.

<sub>ContextKiln is an independent project inspired by <a href="https://x.com/0xCodila/status/2132494572479541686">Codila’s illustrated recap</a>.</sub>
