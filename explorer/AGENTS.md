# explorer/

> L2 | Parent: [../AGENTS.md](../AGENTS.md)

- `README.md` explains offline use, project commands, skill prompts and browser checks.
- `index.html` loads the local catalog first so the shared formatter and Workshop use the same tool IDs.
- `catalog.js` embeds the skill bodies, kits and install targets. Regenerate it with `node scripts/explorer-data.mjs`.
- `workshop.js` filters tools, assembles kits and copies commands and prompts. It exports the same Markdown body to the clipboard and the local download link.
- `workshop.css` lays out the library, kit builder and skill dialog for keyboard and touch.

[PROTOCOL]: Update this header on change, then check AGENTS.md
