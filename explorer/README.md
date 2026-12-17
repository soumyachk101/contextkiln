# Use the Workshop

Open **explorer/index.html** from an extracted copy of the full repository. Keep `assets`, `lib` and `skills` next to `explorer`. The Workshop runs offline without a server or account.

## Use one skill in chat

Search names and descriptions or filter by kit. Choose **Read skill** to inspect its instructions.

- **Already installed?** Choose **Copy prompt**. Start a new chat, paste the example and adapt it to your task. Each prompt names one skill even if you installed a whole kit.
- **No skill loader?** Choose **Copy instructions**. Paste the Markdown into a chat that accepts the text, then describe your own task. The copy omits the YAML metadata. This requires no installation and grants no extra tool access.
- **Prefer a file?** Choose **Download .md** to save the full instructions as a single Markdown file. Attach it to your IDE chat, import it as a prompt, or open it in a text editor as a checklist. The file is generated offline.

If your browser blocks clipboard access, the Workshop selects the text for manual copying.

## Install a custom kit

1. Add individual skills or load a preset under **Your kit**. Loading a preset replaces the selection. Add or remove skills before copying.
2. Search for a tool by name or ID, such as `GitHub Copilot` or `gemini-cli`. Choose it under **Target editor or CLI**. The default is Codex. If the filter hides the selected target, command copying pauses until you choose a match or clear the filter.
3. Choose an install source and review the command. Select **Copy command**, then run it in your target project's terminal. Running the command can download packages and write files.

| Source | Setup |
| --- | --- |
| This local checkout | Name the extracted folder `contextkiln` and place it next to your target project. The command reads local changes. |
| Reviewed GitHub commit | Enter the full 40-character SHA of a commit on GitHub. |
| GitHub default branch | Use the current default branch. Local changes stay out of the install. |

The target list comes from the pinned Skills registry. Choose **Universal** only if your tool looks for skills in `.agents/skills`. For other tools, use **Copy instructions** in the skill dialog.

The Workshop never executes commands, sends telemetry or stores your selection across reloads. Following the GitHub link opens GitHub.

## Update the catalog

From the repository root with Node.js 22.20 or later, install the pinned dependencies and regenerate the snapshot after changing a skill, kit, version or tool registry. Browser users need only the generated files.

```sh
npm ci --ignore-scripts
node scripts/explorer-data.mjs
node scripts/validate-plugins.mjs
node --test scripts/kiln.test.mjs
```

The optional browser smoke tests are separate from runtime dependencies. With Python Playwright and its Chromium executable already installed:

```sh
python3 tests/workshop_browser.py
```

Tests use a network-disabled browser context and open the actual file preview. The copy tests substitute the Clipboard API to avoid modifying your system clipboard.
