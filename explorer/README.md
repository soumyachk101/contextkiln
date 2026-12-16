# Use the Workshop

Open **explorer/index.html** from an extracted copy of the full repository. No server, package installation, editor or model is needed. You can disconnect from the network after downloading the repository. Keep the sibling `assets`, `lib` and `skills` directories intact for the art, command formatter and source links.

1. **Browse.** Search names and descriptions or filter by kit. Choose **Read skill** to see the full instructions.
2. **Build.** Add individual skills or load a preset. Loading a preset replaces your selection; remove or add individual skills afterward to customize it.
3. **Copy.** Pick the editor and source. For a local checkout, the command expects the target project and a folder named `contextkiln` to be siblings. For a public preview, use the full SHA of the reviewed commit. Following GitHub's default branch won't include an unmerged skill.
4. **Review before running.** The Workshop never executes or installs anything. The copy button puts text on the clipboard; if direct clipboard access is blocked, it selects the command for manual copying. Commands run later in your terminal may download packages or change your target project.

There is no telemetry, account login or remote request while assembling a kit. Following the GitHub link opens GitHub. The browser deliberately does not retain your selection across reloads.

## Update the catalog

Edit the canonical `skills/*/SKILL.md` and `field-kits.json`, then regenerate the browser data. The generated JavaScript lets the browser start directly from disk, without trying to fetch a JSON file.

```sh
node scripts/explorer-data.mjs
node scripts/validate-plugins.mjs
node --test scripts/kiln.test.mjs
```

The optional browser smoke tests are separate from runtime dependencies. With Python Playwright and its Chromium executable already installed:

```sh
python3 tests/workshop_browser.py
```

Tests use a network-disabled browser context and open the actual file preview. The copy tests substitute the Clipboard API to avoid modifying your system clipboard.
