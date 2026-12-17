# Install ContextKiln in your editor

Pick **one route per tool**. The [portable installer](../README.md#supported-tools) covers the full registry. The native routes below load the entire [skills directory](../skills/). Installing both can give you duplicate commands.

For a tool outside the registry, use `npx contextkiln add bug-repro --agent universal` if it reads `.agents/skills`. For a chat without skill support, paste the instructions from the [Workshop](../explorer/README.md). See the [chat examples](commands.md) to invoke an individual skill.

These are repository installs, not listings in a public store. The plugin has no background process, hooks, or MCP server. Your agent still needs its own access to any media or running app you want it to inspect.

## Pin a revision

The short install commands follow the repository default branch and use the latest `skills` CLI release. Replace `FULL_COMMIT_SHA` below with the 40-character commit ID of the version you reviewed. The commit must already be available on GitHub.

```sh
npx skills add soumyachk101/contextkiln@FULL_COMMIT_SHA --skill bug-repro -a codex
```

**Testing an unmerged change?** Check out the branch in a folder named `contextkiln` next to your target project. From the target project:

```sh
npx skills add ../contextkiln --skill bug-repro test-matrix release-evidence -a codex
```

Or print a command from the checkout. Replace `debug` with a kit or skill name and `codex` with the target agent. The guide only prints; run the resulting command in the target project, not the checkout.

```sh
node scripts/kiln.mjs debug codex local
node scripts/kiln.mjs debug codex
```

Use a full commit SHA instead of `local` for a pinned GitHub command. Omit the source argument for the default branch. Run `node scripts/kiln.mjs --help` for the full list of targets.

## Claude Code

From a [Claude Code 2.1.275+ session](https://code.claude.com/docs/en/plugins/install), run the following.

```text
/plugin install contextkiln --marketplace soumyachk101/contextkiln
```

Or use the two terminal commands below. Claude Code can run `npm ci` in its plugin cache. If the package registry is unavailable, use the offline Workshop to copy the instructions.

```sh
claude plugin marketplace add soumyachk101/contextkiln
claude plugin install contextkiln@contextkiln-tools
```

Start a new session. Try `/contextkiln:rewrite The save button sometimes does nothing. Keep the API unchanged.` To preview a checkout without adding a marketplace, run `claude --plugin-dir ./contextkiln` from its parent directory.

[Claude marketplace guide](https://code.claude.com/docs/en/plugins/create-marketplace) · [Plugin manifest](../.claude-plugin/plugin.json)

## Codex CLI

```sh
codex plugin marketplace add soumyachk101/contextkiln
codex plugin add contextkiln@contextkiln-tools
codex plugin list --marketplace contextkiln-tools
```

Start a new session and check the skill picker for `rewrite`. If your CLI doesn't have `codex plugin`, use the portable installer instead.

[Codex plugin packaging](https://developers.openai.com/plugins/build/plugins) · [Marketplace](../.agents/plugins/marketplace.json)

## Cursor

For a local install on macOS or Linux:

```sh
git clone https://github.com/soumyachk101/contextkiln.git "$HOME/.cursor/plugins/local/contextkiln"
```

On Windows, clone to `%USERPROFILE%\.cursor\plugins\local\contextkiln`. Run **Developer: Reload Window** and check the plugin's skills in **Customize**. Local imports must be allowed. Clone into the folder rather than symlinking an external checkout.

[Local plugin loading](https://cursor.com/docs/plugins#test-plugins-locally) · [Cursor manifest](../.cursor-plugin/plugin.json)

## Kiro

In the IDE, open **Powers → Add Custom Power → Import power from a repository URL** (called **Import power from GitHub** in older versions). Paste `https://github.com/soumyachk101/contextkiln` and select **Install**.

For a local checkout with a Kiro CLI that supports Powers:

```sh
git clone https://github.com/soumyachk101/contextkiln.git
kiro-cli powers install ./contextkiln
```

[Kiro Powers](https://kiro.dev/docs/powers/installation/) · [CLI commands](https://kiro.dev/changelog/cli/2-25/) · [Portable manifest](../plugin.json)

## Google Antigravity

```sh
agy plugin install https://github.com/soumyachk101/contextkiln
agy plugin list --json
```

Look for `contextkiln` and the installed skill names. [Antigravity plugin guide](https://antigravity.google/docs/plugins/) · [Portable manifest](../plugin.json)

## OpenCode

Use a skills source, not a JavaScript plugin. To follow the GitHub version, add this URL to the `skills` array in your existing `opencode.json` or `opencode.jsonc`. Preserve other entries.

```json
{
  "skills": ["https://raw.githubusercontent.com/soumyachk101/contextkiln/main/skills/"]
}
```

For a fixed revision, replace `main` with a reviewed commit SHA. On versions without HTTP catalogs, install local files with `npx skills add soumyachk101/contextkiln -a opencode`.

[OpenCode skills sources](https://opencode.ai/docs/skills/#catalogs) · [Catalog](../skills/index.json)

Use the [offline Workshop](../explorer/README.md) to combine skills before generating an install command. It does not install plugins or alter editor settings.

## Check a checkout

Run `node scripts/validate-plugins.mjs` from the repository root. The offline check catches mismatched plugin names, versions, marketplace paths, skill directories and catalog entries. It does not simulate the editors. For local testing, replace `soumyachk101/contextkiln` in either marketplace command with the absolute path to your checkout.

When shipping changed skills, bump the version in all three plugin manifests and the entries in `skills/index.json` so clients refresh their caches.

After `npm ci --ignore-scripts`, run the offline guide tests and exercise both project installers in temporary directories.

```sh
npm test
npm run test:installs
```

The matrix checks the installer report, project scope, destination and source files for every registered target. For Eve the Skills CLI reflows YAML, so the check compares parsed metadata and the Markdown body. The matrix never starts an editor.
