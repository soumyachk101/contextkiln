---
name: package-surface
description: Verify a packed library or CLI from a clean consumer project before publication. Use for missing exports, absent assets, broken entry points or a tarball that works only inside its source checkout.
---

# Test what ships, not what sits beside it

Choose a public import or CLI command that a consumer needs. Trace it from the published manifest to the entry file and one asset or dependency it loads at runtime. A successful build in a monorepo can borrow files from its neighbors.

## Draw the package boundary

1. Pin the candidate archive and expected package name and version. Use an authorized local artifact or inspect packaging steps before creating one in scratch. No publishing, tags or global installation. Treat lifecycle hooks and executable content as code requiring review.
2. Compare actual archive members with the intended public surface. Check filename case, executable mode, export targets, type declarations and runtime data where relevant. Map each advertised entry point to its member. Report unexpected private files by path only. Stop if the archive or required scripts are untrusted.
3. Install the **same archive** into a disposable consumer outside the source tree, with no workspace links or user configuration. Disable lifecycle scripts for the initial check. If setup requires a hook, state the limitation instead of silently enabling it. Show the resolved path and version. Reject results from a global executable, a registry fallback or the original checkout.
4. For reviewed code, exercise the public entry point and a path that reads real packaged data. Use offline inputs and a temporary home. Check the observed value against an expectation independent of the package. Include a control such as a known missing key so an unconditional fallback cannot pass.

## Output

Give **archive digest | entry point | expected member | consumer result** and the supported targets not exercised. Separate inspection from execution. If only the checkout is available, give an unrun consumer check rather than claiming the package works.

## Example

Use package-surface. Check this local CLI archive in a clean consumer project. Exercise a command that reads packaged data and a missing-key case. Do not publish.

A reporting CLI prints its version even when `templates/plain.txt` is missing. Render a sample with the plain template from the consumer directory. Check the expected heading, then request an unknown template and verify the documented error. A version check alone never reads the template.
