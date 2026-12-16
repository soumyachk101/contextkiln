---
name: package-surface
description: Verify a packed library or CLI from a clean consumer project before publication. Use for missing exports, absent assets, broken entry points or a tarball that works only inside its source checkout.
---

# Test what ships, not what sits beside it

Choose a public import or CLI command that a consumer needs. Trace it from the published manifest to the entry file and one asset or dependency it loads at runtime. A successful build in a monorepo can borrow files from its neighbors.

## Draw the package boundary

1. Pin the candidate archive and expected package name and version. Use an authorized local artifact or inspect packaging steps before creating one in scratch. No publishing, tags or global installation. Treat lifecycle hooks and executable content as code requiring review.
2. Compare actual archive members with the intended public surface. Check filename case, executable mode where relevant, export targets, type declarations and runtime data. Report unexpected private files by path only; don't display their contents. Stop if the archive or required scripts are untrusted.
3. Install the **same archive** into a disposable consumer outside the source tree, with no workspace links or user configuration. Disable lifecycle scripts for the initial check. If setup requires a hook, state the limitation instead of silently enabling it. Verify where the dependency actually resolves.
4. For reviewed code, exercise the public entry point and a path that reads real packaged data. Use offline inputs and a temporary home. Check the observed value against an expectation independent of the package. Include a control such as a known missing key so an unconditional fallback cannot pass.

## Output

Give **archive digest | entry point | expected member | consumer result** and the supported targets not exercised. Separate inspection from execution. If only the checkout is available, give an unrun consumer check rather than claiming the package works.

## Example

A reporting CLI prints its version, but rendering a sample fails because the archive omitted `templates/plain.txt`. Run the ordinary render from the consumer directory and verify the expected heading. A passing `--version` alone never read the template.
