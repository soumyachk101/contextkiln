# Release ContextKiln through GitHub Actions

This release workflow only runs when a maintainer dispatches it. **Verify** is the default and cannot publish. **Stage** can submit a new release to npm for a maintainer’s separate approval. Neither mode republishes 1.3.0, changes a GitHub release or tag, or uses a long-lived npm access token.

## Set up GitHub once

1. Merge the reviewed workflow into the canonical repository’s `main` branch. In **Actions → ContextKiln npm release**, choose `main` and **verify**. Leave the version blank unless you want to check a particular version. Verify uses no trust connection, npm credentials, environment approval or branch protection and does not stage anything.
2. For stage mode, protect only `main` if it is not already protected. In **Settings → Rules → Rulesets**, an active ruleset targeting only `main` with **Block force pushes** and **Restrict deletions** is sufficient for this gate. No repository-wide rules or new PR-review requirement are needed for the workflow. This prevents rewriting the trusted release branch while it waits for review.
3. In **Settings → Environments**, create **npm-release** before saving npm trust. Under **Deployment branches and tags**, select **Selected branches and tags**, then add a **Branch** rule named exactly `main`. Require an authorized release reviewer and disable administrative bypass where supported. Only `soumyachk101` can dispatch or rerun stage mode. Enable **Prevent self-review** only if another authorized person can review the job; a sole reviewer cannot approve their own run with that setting enabled.
4. Inside **npm-release → Environment variables**, add `CONTEXTKILN_NPM_STAGE_ENABLED` = `true` only after these protections are set and you are ready to stage a new version. Do not create a repository-level variable of that name. Leaving it unset blocks staging even if GitHub implicitly creates a blank environment. No GitHub secret or npm token is needed.

See [GitHub environment rules](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments) and [how required reviewers approve jobs](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/review-deployments).

## Connect npm when a new release is ready

The package must exist already. In the `contextkiln` package’s settings on npmjs.com, find **Trusted publishing** and add **GitHub Actions**. Enter these exact, case-sensitive fields:

| npm field | Value |
| --- | --- |
| Organization or user | `soumyachk101` |
| Repository | `contextkiln` |
| Workflow filename | `publish.yml` (the file is `.github/workflows/publish.yml`) |
| Environment | `npm-release` |
| Permissions | Stage only. Leave direct `npm publish` and `npm dist-tag` disabled. |

Save the connection only once the GitHub environment is set up and a reviewed **new** stable release is ready. Allow time to finish both staging and approval: npm requires the connection’s first successful publication within two days of creation. If the connection expires, delete and recreate it when you can finish a new release. Do not use 1.3.0 to validate an expired connection. After verifying the first trusted release, consider npm’s package setting **Require two-factor authentication and disallow tokens**.

[Trusted publishing, required fields and expiry](https://docs.npmjs.com/trusted-publishers/) · [Staged publishing requirements](https://docs.npmjs.com/staged-publishing/)

## Release a new version

1. Prepare and review the new stable version in a separate PR. Keep `package.json`, the root package fields in `npm-shrinkwrap.json`, the plugin versions, and the skill catalog version in sync. Regenerate the Workshop catalog and run the project tests. This workflow never changes a version number. The GitHub-hosted jobs use Node 24.24.0 with npm 11.21.3; staged publishing requires at least npm 11.15.0, and the CLI package itself requires Node 22.20 or later.
2. After merging to protected `main`, run **verify** with the new exact version. It runs the release and CLI tests, checks the archive allowlist, and smoke-tests a skill from the packed CLI in a temporary project. Compare the run’s commit, package version and archive SHA-256. **Verify does not contact the npm staging endpoint or request an OIDC token.**
3. As `soumyachk101`, run the same workflow on `main` with **stage** and the exact new `package.json` version. The verification job repeats the checks and rejects an existing version or a version behind the current stable releases. Approve the **npm-release** job on GitHub only after reviewing the source version and checks. It downloads the tested same-run archive, verifies its SHA-256, then uses GitHub OIDC to stage that specific archive for the `latest` tag. It does not publish the archive to the live registry.
4. On npmjs.com, open **Staged Packages** and inspect the package name, version, files and provenance. If using the CLI, a signed-in maintainer can inspect with `npm stage view <stage-id>` and download with `npm stage download <stage-id>`. Compare the downloaded tarball’s SHA-256 to the Actions run. Check that the staged version would still be the newest stable release. Approve the exact stage with account 2FA in the UI or with `npm stage approve <stage-id>`. Reject a mismatched stage instead of approving it. Pending stages are not public releases.
5. After approval, check the registry’s version and tarball integrity before announcing it. If a staging run errors after upload, check **Staged Packages** before retrying; do not try to overwrite or republish a version.

[Node 24.24.0 toolchain](https://nodejs.org/en/download/archive/v24.24.0) · [npm stage command reference](https://docs.npmjs.com/cli/v11/commands/npm-stage/)
