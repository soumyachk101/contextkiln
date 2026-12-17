# ContextKiln CLI

Use Node.js 22.20 or later. Run `npx contextkiln --version` to identify the package you are using. The first run can download packages from npm. Once installed, the CLI reads the bundled Markdown and pinned tool registry locally.

## Install your first skill

Open a terminal in the project that needs the skill.

```sh
npx contextkiln
```

1. At **Skill or kit**, enter a skill ID such as `bug-repro`, a kit ID such as `debug`, or the displayed kit number. Type `?` to list skills. Version 1.6.0 adds `/checkpoint` and other keyword searches here.
2. At **Editors**, type `?` for every target or `/gemini` to filter. Select numbers or IDs. Use commas to choose several, for example `gemini-cli,github-copilot,windsurf`.
3. At **Scope**, press Enter for this project or type `global` for your home directory. Eve and PromptScript only support projects.
4. Check every destination. Confirm with `install` for Project or `install global` for Global. Press Enter at confirmation to cancel.
5. Start a new session in your agent. Try `Use bug-repro. Compare resetting a pending search with a normal search. Leave the code unchanged.`

A field kit copies three skills. Invoke a single skill in chat. Your tool determines which [chat commands](https://github.com/soumyachk101/contextkiln#chat-commands) are available.

## Read-only commands

| Command | Result |
| --- | --- |
| `npx contextkiln list` | Every kit and individual skill |
| `npx contextkiln find checkpoint` | Skills matching all search words |
| `npx contextkiln agents` | Registered tools, IDs and project-only restrictions |
| `npx contextkiln agents copilot` | Tools matching a name or ID, starting in 1.6.0 |
| `npx contextkiln show debug` | One starter prompt per skill in the kit, starting in 1.6.0 |
| `npx contextkiln prompt bug-repro` | Full Markdown instructions without YAML for one skill, starting in 1.6.0 |

If your tool cannot load a skill file, paste the output of `prompt` into its chat and add your actual task. The [offline Workshop](https://github.com/soumyachk101/contextkiln/blob/main/explorer/README.md) offers the same text through **Copy instructions** and **Download .md**. Attach the file to your IDE chat or open it as a checklist. Replace the example with your own task.

## Direct project installs

Install a single skill or substitute a kit ID. The command previews paths before asking for approval.

```sh
npx contextkiln add backfill-replay --agent windsurf
```

In 1.6.0, review the same plan for several tools with a successful read-only exit.

```sh
npx contextkiln add debug -a gemini-cli,github-copilot,windsurf --dry-run
```

Remove `--dry-run` to confirm interactively. For automation, replace it with `--yes` only after reviewing the project paths. Both flags together are invalid. The CLI rejects unknown IDs and wildcard selections before writing. Targets that share a destination receive one copy per skill.

If the tool reads `.agents/skills/<name>/SKILL.md`, choose `universal`. Otherwise use the host's documented import method or paste the instructions. A registry entry describes where to put the files. It does not certify a particular version of the host.

## File behavior and recovery

- The CLI copies only the selected `SKILL.md` files. It leaves editor settings, lockfiles and `.gitignore` unchanged. It does not start a model.
- The CLI rejects existing skill directories and linked destination components. Inspect the reported path for a previous installation before retrying. Preserve your edits and check which other tools share the folder.
- The CLI rejects project installs in the home directory and filesystem root. Global destinations must be inside the home directory. The interactive picker is the only global route in this CLI.
- An I/O error can interrupt a copy. Compare files against the preview before retrying. To undo an install, remove only the skill folders this run created after checking them for edits.
- In a pipe, running the CLI with no arguments prints help. An unapproved `add` prints the plan and exits with an error. Use `--dry-run` for a successful preview on 1.6.0.
- `npm install -g contextkiln` puts the command on your PATH. It does not install skills. The separate [Skills CLI](https://github.com/vercel-labs/skills) has its own settings and lockfile behavior.

## Check this source version

From the repository root, run the following to build a local archive without publishing.

```sh
npm ci --ignore-scripts
npm test
npm pack --ignore-scripts
```

From a separate temporary project, replace the path with the location of your archive.

```sh
npm exec --package /absolute/path/to/contextkiln-1.6.0.tgz -- contextkiln show debug
```

To test directly from a checkout, replace `npx contextkiln` with `node /absolute/path/to/contextkiln/bin/contextkiln.mjs`. The current working directory is the installation root.
