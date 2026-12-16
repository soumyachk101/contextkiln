# Standalone CLI

This CLI and the [portable Skills CLI route](plugins.md) are separate. The standalone package bundles ContextKiln's skill files and uses the Skills 1.11.0 registry to offer editor and CLI targets. It copies only the bundled instructions to the selected skill directories. You don't need a GitHub account or a token to install the bundled skills. Installing the npm package itself may need npm registry access; using `list` and `find` after installation does not.

## Verify an unpublished build

Use Node.js 22.20 or later. From this repository, run:

```sh
npm ci --ignore-scripts
npm test
npm pack --dry-run
npm pack
```

From a separate throwaway project, pass the tarball you just built:

```sh
npm exec --package /absolute/path/to/contextkiln-1.5.0.tgz -- contextkiln
npm exec --package /absolute/path/to/contextkiln-1.5.0.tgz -- contextkiln list
npm exec --package /absolute/path/to/contextkiln-1.5.0.tgz -- contextkiln find checkpoint
npm exec --package /absolute/path/to/contextkiln-1.5.0.tgz -- contextkiln add data --agent codex
npm exec --package /absolute/path/to/contextkiln-1.5.0.tgz -- contextkiln add pipeline --agent cursor
```

Use `--yes` only after reviewing a project-scoped install that you intend to approve. It never approves a global install. The picker requires an interactive terminal. In a pipe or script, running with no arguments prints help and makes no changes.

## Choose your editors

The picker here describes this source version. If your published npm version does not recognize `agents`, use the local tarball instructions above.

Run `npx contextkiln` and choose a skill or kit. The picker shows six common targets first. Type `?` for every target in Skills 1.11.0 or search with a prefix like `/gemini`. Enter individual IDs or comma-separated choices, for example `claude-code, codex, gemini-cli`. Use `npx contextkiln agents` for the full list without starting an install.

- **Project (default):** Press Enter at the scope prompt to write inside the current project. The picker previews each file, then asks you to type `install`. In scripts, use `contextkiln add <skill-or-kit> --agent <id>` for a single target.
- **Global:** Type `global` at the scope prompt. The picker previews the selected paths in your home, then requires a separate `install global` confirmation. Some targets are project-only. Custom SDK paths outside your home are refused.

Press Enter at confirmation to cancel. Editors sharing a destination receive one copy per skill. Installing the npm CLI globally only puts the command on your PATH; it does not copy skills.

## Use after registry publication

The unpinned commands below use the current npm release, which may differ from the repository. Run `npx contextkiln --version` to check it.

```sh
npx contextkiln
npx contextkiln list
npx contextkiln find keyboard
npx contextkiln add debug --agent codex
```

The following commands work with the npm package starting with 1.4.0:

```sh
npx contextkiln find checkpoint
npx contextkiln add data --agent codex
npx contextkiln add pipeline --agent cursor
```

The `data` kit checks imports, batch restarts and record differences. The `pipeline` kit covers test flakiness, build drift and package contents. You can also request an individual member such as `package-surface` instead of the full kit.

The CLI does not replace existing skills, follow symlinks or junctions in the destination, edit editor configuration, or write a lockfile or `.gitignore`. It copies the selected `SKILL.md` files without starting an editor. A target being listed does not mean its editor is installed or has been tested. A disk or permission error can stop copying after some files have been written. Use the portable route if you need its lockfile or other install behavior.

The npm package includes the [MIT License](../LICENSE) starting with version 1.4.1. Dependencies retain their own licenses.
