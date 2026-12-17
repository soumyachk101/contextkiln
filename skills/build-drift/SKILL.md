---
name: build-drift
description: Investigate a reproducible build that produces different artifacts or checksums from the same source. Separate archive metadata, generated content and environment differences without altering the release files.
---

# Find the first byte difference that matters

Two archive digests disagree. First establish that the builds were meant to be identical. A signed release and an unsigned local build may be different by design.

## Compare from the outside in

1. Pin the source tree, lockfile, toolchain, build flags, target architecture and relevant locale or clock settings. Record only known non-sensitive inputs. If sources differ, label the comparison a revision diff rather than evidence of nondeterminism.
2. Prefer existing authorized artifacts. If a rebuild is requested, inspect the build steps first and use separate disposable directories with matching inputs, no deployment credentials and no publishing or signing. Repeat under the same conditions before varying one factor.
3. Compute a digest for each original artifact with the same algorithm. Compare member lists, order, file types, link targets, modes, timestamps and content hashes with read-only inspection tools. Keep duplicate paths in archive order and compare each occurrence. Do not execute archive contents or unpack unfamiliar archives into a workspace.
4. Locate the earliest divergent intermediate. If a payload differs, compare the smallest changed file for generated paths, random IDs or ordering. If contents agree, check container metadata and compression settings. Test a candidate cause by changing just that input and recording whether the difference follows it.

## Output

Report **input held fixed | variable | first differing layer | evidence**. Distinguish byte equality from equivalent extracted contents. Preserve the originals. Never remove signatures or normalize away a difference to manufacture a pass. Without a second artifact, list the exact comparison still needed.

## Example

Use build-drift. Compare these two release archives from the same commit. Find the first difference in contents, modes or metadata and explain its effect. Preserve both files.

Suppose the launcher has the same content hash in both archives, but its mode changes from `0755` to `0644`. Direct execution can fail on systems that preserve those permissions. Compare the mode before packaging to distinguish a build change from an archive writer change.
