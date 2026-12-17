# ContextKiln

ContextKiln distributes Markdown skills through an npm CLI, editor plugins and an offline Workshop.
The CLI requires Node.js 22.20.0 or later. It reads the target registry from `skills` 1.11.0.

## Source map

- [skills/](skills/AGENTS.md) holds one `SKILL.md` per skill. `skills/index.json` lists the files and catalog versions.
- `field-kits.json` assigns each skill to one kit. The CLI, Workshop and README share these groups.
- `bin/` owns the [CLI and file copy](bin/AGENTS.md). `lib/` owns the [shared catalog and portable formatter](lib/AGENTS.md).
- `explorer/` runs the [Workshop](explorer/AGENTS.md) from disk. Run `npm run catalog` after changing skills, kits, versions or the pinned registry.
- `assets/` supplies the [README artwork and Workshop icon](assets/AGENTS.md).
- `docs/` contains [installation guides, chat examples and release instructions](docs/AGENTS.md). `CONTRIBUTING.md` defines contribution checks.
- `examples/` contains runnable fixtures and sample briefs. `benchmarks/` records installer measurements and inputs.
- `scripts/` contains the [guide and validation tools](scripts/AGENTS.md). `tests/` covers the [CLI, release checks and Workshop](tests/AGENTS.md).
- `plugin.json`, `.agents/`, `.claude-plugin/` and `.cursor-plugin/` describe native installations.
- `package.json` selects the npm payload. `npm-shrinkwrap.json` pins dependencies.
- [.github/](.github/AGENTS.md) runs cross-platform checks separately from manually requested releases.

## Checks

Run `npm test`, `node scripts/validate-plugins.mjs` and `node scripts/explorer-data.mjs --check` from the repository root.
On POSIX, run `python3 tests/contextkiln_picker.py` to check the interactive install path.
Keep the README catalog in sync with the skill files. Check both cover sizes when the artwork changes.
