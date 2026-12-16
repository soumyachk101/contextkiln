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
npm exec --package /absolute/path/to/contextkiln-1.3.0.tgz -- contextkiln
npm exec --package /absolute/path/to/contextkiln-1.3.0.tgz -- contextkiln list
npm exec --package /absolute/path/to/contextkiln-1.3.0.tgz -- contextkiln add debug --agent codex
```

Use `--yes` only after reviewing a project-scoped install that you intend to approve. Without it, type `install` when prompted or press Enter to cancel. The picker is only offered in an interactive terminal. In a pipe or script, running with no arguments prints help and makes no changes.

## Use after registry publication

Only after the maintainer has published and verified the npm package, the registry equivalent is:

```sh
npx contextkiln
npx contextkiln list
npx contextkiln find keyboard
npx contextkiln add debug --agent codex
```

The CLI copies the selected files into the project's skill directory. It refuses to replace an existing selected skill or follow an existing symlink/junction along the project install path. It does not write a lockfile or edit the project's `.gitignore`. Some supported editors read the same shared `.agents/skills` folder. This mode does not modify global editor settings or install native plugins. Keep using the portable route if you need its lockfile or other install behavior.

The repository has not declared a software license. Its npm metadata does not grant one.
