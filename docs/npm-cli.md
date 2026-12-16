# Standalone CLI

This CLI and the [portable Skills CLI route](plugins.md) are separate. The standalone package bundles ContextKiln's skill files and uses Skills 1.11.0 to copy them into an editor's project folder. You don't need a GitHub account or a token to install the bundled skills. Installing the npm package itself may need npm registry access; using `list` and `find` after installation does not.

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
npm exec --package /absolute/path/to/contextkiln-1.4.0.tgz -- contextkiln
npm exec --package /absolute/path/to/contextkiln-1.4.0.tgz -- contextkiln list
npm exec --package /absolute/path/to/contextkiln-1.4.0.tgz -- contextkiln find checkpoint
npm exec --package /absolute/path/to/contextkiln-1.4.0.tgz -- contextkiln add data --agent codex
npm exec --package /absolute/path/to/contextkiln-1.4.0.tgz -- contextkiln add pipeline --agent cursor
```

Use `--yes` only after reviewing a project-scoped install that you intend to approve. Without it, type `install` when prompted or press Enter to cancel. The picker is only offered in an interactive terminal. In a pipe or script, running with no arguments prints help and makes no changes.

## Use after registry publication

The unpinned commands below use the current npm release, which may differ from the repository. Run `npx contextkiln --version` to check it.

```sh
npx contextkiln
npx contextkiln list
npx contextkiln find keyboard
npx contextkiln add debug --agent codex
```

Once the registry has **1.4.0 or later**, try the new kits. Pin the version if you want these exact instructions:

```sh
npx contextkiln@1.4.0 find checkpoint
npx contextkiln@1.4.0 add data --agent codex
npx contextkiln@1.4.0 add pipeline --agent cursor
```

The `data` kit checks imports, batch restarts and record differences. The `pipeline` kit covers test flakiness, build drift and package contents. You can also request an individual member such as `package-surface` instead of the full kit.

The CLI copies the selected files into the project's skill directory. It refuses to replace an existing selected skill or follow an existing symlink/junction along the project install path. It does not write a lockfile or edit the project's `.gitignore`. Some supported editors read the same shared `.agents/skills` folder. This mode does not modify global editor settings or install native plugins. Keep using the portable route if you need its lockfile or other install behavior.

The repository has not declared a software license. Its npm metadata does not grant one.
