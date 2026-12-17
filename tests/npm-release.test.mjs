/**
 * [INPUT]: Exercises the release helpers with isolated metadata, pack reports and workflow YAML.
 * [OUTPUT]: Checks release gates, payload membership and staging permissions.
 * [POS]: Guards the boundary between local validation and the release workflow.
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { test } from 'node:test'
import { checkGate, checkPack, checkPublicRegistry, checkRegistry } from '../scripts/npm-release.mjs'

const repo = 'soumyachk101/contextkiln'
const runtime = {
  GITHUB_EVENT_NAME: 'workflow_dispatch',
  GITHUB_REPOSITORY: repo,
  GITHUB_REF: 'refs/heads/main',
  GITHUB_SHA: 'a'.repeat(40),
  GITHUB_WORKFLOW_SHA: 'a'.repeat(40),
  GITHUB_WORKFLOW_REF: repo + '/.github/workflows/publish.yml@refs/heads/main',
  RUNNER_ENVIRONMENT: 'github-hosted',
}
const released = { name: 'contextkiln', version: '1.3.0', repository: { url: `git+https://github.com/${repo}.git` } }
const candidate = { ...released, version: '1.3.1' }
const staging = { ...runtime, GITHUB_REF_PROTECTED: 'true', RELEASE_MODE: 'stage', RELEASE_VERSION: candidate.version, GITHUB_ACTOR: 'soumyachk101', GITHUB_TRIGGERING_ACTOR: 'soumyachk101' }

test('verify is default and checks the already released version without staging it', () => {
  assert.deepEqual(checkGate(runtime, released), { mode: 'verify', version: '1.3.0' })
  assert.deepEqual(checkGate({ ...runtime, RELEASE_VERSION: '1.3.0' }, released), { mode: 'verify', version: '1.3.0' })
  assert.throws(() => checkGate({ ...runtime, RELEASE_VERSION: '1.3.1' }, released), /must match/)
})

test('staging accepts a new stable version only on the canonical protected main ref', () => {
  assert.deepEqual(checkGate(staging, candidate), { mode: 'stage', version: '1.3.1' })
  const rejects = [
    [{ GITHUB_EVENT_NAME: 'push' }, /dispatch/],
    [{ GITHUB_EVENT_NAME: 'pull_request_target' }, /dispatch/],
    [{ GITHUB_REPOSITORY: 'fork/contextkiln' }, /canonical/],
    [{ GITHUB_REF: 'refs/tags/v1.3.1' }, /main/],
    [{ GITHUB_REF: 'refs/heads/test' }, /main/],
    [{ GITHUB_SHA: 'a'.repeat(39), GITHUB_WORKFLOW_SHA: 'a'.repeat(39) }, /commit SHA/],
    [{ GITHUB_WORKFLOW_SHA: 'b'.repeat(40) }, /Workflow commit/],
    [{ GITHUB_WORKFLOW_REF: repo + '/.github/workflows/another.yml@refs/heads/main' }, /workflow ref/],
    [{ RUNNER_ENVIRONMENT: 'self-hosted' }, /GitHub-hosted/],
    [{ GITHUB_ACTOR: 'contributor' }, /owner may dispatch/],
    [{ GITHUB_TRIGGERING_ACTOR: 'contributor' }, /owner may rerun/],
    [{ GITHUB_REF_PROTECTED: 'false' }, /protected/],
    [{ GITHUB_REF_PROTECTED: undefined }, /protected/],
    [{ RELEASE_MODE: 'publish' }, /verify or stage/],
    [{ RELEASE_VERSION: '' }, /stable/],
    [{ RELEASE_VERSION: '1.3.2' }, /must match/],
    [{ RELEASE_VERSION: '1.3.1-beta.1' }, /stable/],
    [{ RELEASE_VERSION: '01.3.1' }, /stable/],
    [{ RELEASE_VERSION: '1.3.1\nmode=stage' }, /stable/],
    [{ RELEASE_VERSION: '9007199254740992.3.1' }, /safe integers/],
  ]
  for (const [overrides, error] of rejects) assert.throws(() => checkGate({ ...staging, ...overrides }, candidate), error)
  assert.throws(() => checkGate({ ...staging, RELEASE_VERSION: '1.3.0' }, released), /newer than 1.3.0/)
  for (const fields of [
    { name: 'other-package' }, { repository: { url: 'git+https://github.com/fork/contextkiln' } },
    { publishConfig: { registry: 'https://example.test' } }, { private: true },
  ]) assert.throws(() => checkGate(staging, { ...candidate, ...fields }), /Unexpected|unreviewed/)
})

test('registry checks fail closed for duplicate, older, or missing versions', () => {
  const pack = (...versions) => ({ name: 'contextkiln', versions: Object.fromEntries(versions.map(v => [v, {}])) })
  assert.doesNotThrow(() => checkRegistry(pack('1.3.0', '1.3.1-beta.1'), candidate.version))
  assert.throws(() => checkRegistry(pack('1.3.0', '1.3.1'), candidate.version), /already published/)
  assert.throws(() => checkRegistry(pack('1.3.0', '1.4.0'), candidate.version), /behind/)
  assert.throws(() => checkRegistry(pack(), candidate.version), /already exist/)
  assert.throws(() => checkRegistry({ ...pack('1.3.0'), name: 'not-contextkiln' }, candidate.version), /Unexpected/)
  assert.throws(() => checkRegistry({ name: 'contextkiln', versions: [] }, candidate.version), /version history/)
})

test('packument request uses only the fixed public registry and refuses redirects or failed results', async () => {
  await checkPublicRegistry(candidate.version, async (url, options) => {
    assert.equal(url, 'https://registry.npmjs.org/contextkiln')
    assert.deepEqual(Object.keys(options.headers), ['Accept'])
    assert.equal(options.redirect, 'error')
    assert.equal(options.method, undefined)
    return { status: 200, json: async () => ({ name: 'contextkiln', versions: { '1.3.0': {} } }) }
  })
  for (const status of [302, 401, 403, 404, 429, 500]) {
    await assert.rejects(() => checkPublicRegistry(candidate.version, async () => ({ status })), /blocked/)
  }
})

test('pack report matches the canonical allowlist; unexpected files, paths and versions fail', () => {
  const files = [
    'README.md', 'package.json', 'npm-shrinkwrap.json', 'bin/contextkiln.mjs', 'docs/npm-cli.md',
    'LICENSE',
    'field-kits.json', 'lib/catalog.mjs', 'lib/install-command.js', 'skills/index.json', 'skills/bug-repro/SKILL.md',
  ].map(path => ({ path, mode: path.startsWith('bin/') ? 0o755 : 0o644 }))
  const report = { name: 'contextkiln', version: '1.3.1', filename: 'contextkiln-1.3.1.tgz', files }
  assert.equal(checkPack([report], ['bug-repro'], '1.3.1'), report)
  assert.throws(() => checkPack([report, report], ['bug-repro'], '1.3.1'), /one package/)
  assert.throws(() => checkPack([{ ...report, filename: '../contextkiln-1.3.1.tgz' }], ['bug-repro'], '1.3.1'))
  assert.throws(() => checkPack([{ ...report, version: '1.3.0' }], ['bug-repro'], '1.3.1'))
  assert.throws(() => checkPack([{ ...report, files: [...files, { path: '.npmrc' }] }], ['bug-repro'], '1.3.1'), /unexpected/)
  for (const missing of ['README.md', 'LICENSE', 'lib/catalog.mjs', 'lib/install-command.js']) {
    assert.throws(() => checkPack([{ ...report, files: files.filter(file => file.path !== missing) }], ['bug-repro'], '1.3.1'), /missing/)
  }
  assert.throws(() => checkPack([{ ...report, files: files.map(file => ({ ...file, mode: 0o644 })) }], ['bug-repro'], '1.3.1'))
})

test('only the dedicated protected staging job gets an OIDC permission', () => {
  const { parse } = createRequire(import.meta.resolve('skills/package.json'))('yaml')
  const source = readFileSync(new URL('../.github/workflows/publish.yml', import.meta.url), 'utf8')
  const workflow = parse(source)
  assert.deepEqual(Object.keys(workflow.on), ['workflow_dispatch'])
  assert.equal(workflow.on.workflow_dispatch.inputs.mode.default, 'verify')
  assert.deepEqual(workflow.permissions, {})
  const { verify, stage } = workflow.jobs
  assert.deepEqual(verify.permissions, { contents: 'read' })
  assert.equal(verify.environment, undefined)
  assert.deepEqual(stage.permissions, { 'id-token': 'write' })
  assert.equal(stage.environment, 'npm-release')
  assert.equal(stage.needs, 'verify')
  assert.match(stage.if, /github\.ref_protected/)
  assert.match(stage.if, /github\.actor == 'soumyachk101'/)
  assert.match(stage.if, /github\.triggering_actor == 'soumyachk101'/)
  assert.match(stage.steps[0].run, /RELEASE_ENABLED/)
  assert.match(stage.if, /inputs\.mode == 'stage'/)
  assert.doesNotMatch(source, /secrets\.|NODE_AUTH_TOKEN|NPM_TOKEN|\bnpm publish\b|npm login/)
  const exec = steps => steps.map(step => step.run ?? '').join('\n')
  assert.doesNotMatch(exec(verify.steps), /npm stage publish/)
  assert.doesNotMatch(source, /persist-credentials: true/)
  assert.equal(stage.steps.filter(step => step.run?.includes('npm stage publish')).length, 1)
  assert.match(exec(stage.steps), /sha256sum --check --strict[\s\S]+npm stage publish \.\/contextkiln\.tgz/)
  assert.equal(stage.steps.some(step => step.uses?.startsWith('actions/checkout')), false)
  for (const { uses } of [...verify.steps, ...stage.steps]) {
    if (uses) assert.match(uses, /^actions\/[a-z-]+@[0-9a-f]{40}$/)
  }
})
