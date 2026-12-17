# Contributing to ContextKiln

Start with one reproducible task. A useful change makes a skill easier to choose, makes its result easier to verify, or fixes a specific installation path.

## Set up a checkout

Use Node.js 22.20 or later. The shrinkwrap pins the Skills registry used for testing.

```sh
npm ci --ignore-scripts
npm test
```

## Improve a skill

1. Choose the closest existing skill. Keep one portable `skills/<id>/SKILL.md` with a lowercase, hyphenated ID and a one-line YAML description. Name a concrete trigger and distinguish it from nearby skills.
2. Give the agent a bounded task, an observable result and a fallback when it cannot run the check. Keep examples synthetic. Avoid requiring a specific model or editor.
3. Under `## Example`, leave a blank line and write one plain line beginning `Use <id>. ` with a realistic task. Keep it within 180 characters. Follow it with a worked example.
4. Keep `skills/index.json`, `field-kits.json` and the README in sync. Each kit contains three skills and every skill belongs to one kit. Update the command index and summary if membership changes.
5. Run `npm run catalog`. Review the generated tool table, [chat examples](docs/commands.md) and Workshop snapshot. Edit their sources to correct them.

The release maintainer updates the package, plugin and catalog versions together. See the [release procedure](docs/npm-release.md).

## Check your change

| Change | Check |
| --- | --- |
| All changes | `npm test` runs the guide, CLI, catalog and release tests. |
| Picker | `python3 tests/contextkiln_picker.py` uses a POSIX terminal and temporary home. |
| Installer or target registry | `npm run test:installs` exercises both installers for every kit and target. Allow several minutes. |
| Workshop | [Run the offline browser tests](explorer/README.md) and check keyboard navigation at a narrow width. |
| Package contents | `npm pack --dry-run --ignore-scripts` and [test the archive outside the checkout](docs/npm-cli.md#check-this-source-version). |

For a registry change, update the pinned dependency and shrinkwrap, then regenerate the catalog. Verify the project folder and any shared destination. Keep personal paths out of generated files.

## Report a problem

[Open an issue](https://github.com/soumyachk101/contextkiln/issues/new) with the tool name and ID, OS, Node.js and CLI versions, install route, scope, minimal reproduction, expected result and actual result. Redact personal paths, credentials and private project data.

For a pull request, include the before-and-after result, the commands you ran and any checks you skipped. Distinguish files copied to a test directory from a skill actually loaded in an editor.
