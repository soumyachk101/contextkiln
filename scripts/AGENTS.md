# scripts/

> L2 | Parent: [../AGENTS.md](../AGENTS.md)

- `check-installs.mjs` tests both project installers across every tool and kit. Only the Skills CLI's Eve path reserializes front matter.
- `explorer-data.mjs` builds or checks the Workshop snapshot, README target table and chat guide.
- `reference.mjs` formats the registry by project path type and groups skill prompts by kit.
- `kiln.mjs` searches the local catalog and prints commands through the shared formatter. It never installs skills.
- `kiln.test.mjs` tests the guide, command formatter, catalog agreement and worked examples.
- `npm-release.mjs` verifies workflow inputs, the package file list and archive integrity before staging.
- `validate-plugins.mjs` checks manifests, catalogs, README kit rows, skill links and artwork against the checkout.

[PROTOCOL]: Update this header on change, then check AGENTS.md
