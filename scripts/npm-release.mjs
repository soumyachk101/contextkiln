/**
 * [INPUT]: Reads release metadata, registry results and the npm archive report.
 * [OUTPUT]: Validates release inputs, allowed package files and archive integrity.
 * [POS]: The manually dispatched release workflow runs these checks before staging.
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { appendFileSync, copyFileSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const repository = 'soumyachk101/contextkiln'
const packageName = 'contextkiln'
const owner = 'soumyachk101'
const workflow = repository + '/.github/workflows/publish.yml@refs/heads/main'
const registryEndpoint = 'https://registry.npmjs.org/contextkiln'
const existingRelease = '1.3.0'
const stable = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/
const read = name => JSON.parse(readFileSync(new URL('../' + name, import.meta.url), 'utf8'))
const digest = (algorithm, bytes, encoding) => createHash(algorithm).update(bytes).digest(encoding)

function versionParts(text) {
  assert.ok(typeof text === 'string' && text === text.trim() && stable.test(text), 'A stable X.Y.Z version is required.')
  const parts = text.split('.').map(Number)
  assert.ok(parts.every(Number.isSafeInteger), 'Version components must be safe integers.')
  return parts
}

function compare(a, b) {
  const [aMajor, aMinor, aPatch] = versionParts(a)
  const [bMajor, bMinor, bPatch] = versionParts(b)
  return aMajor - bMajor || aMinor - bMinor || aPatch - bPatch
}

export function checkGate(env, meta) {
  assert.equal(env.GITHUB_EVENT_NAME, 'workflow_dispatch', 'Release checks must be dispatched manually.')
  assert.equal(env.GITHUB_REPOSITORY, repository, 'Release checks must run in the canonical repository.')
  assert.equal(env.GITHUB_REF, 'refs/heads/main', 'Release checks must run on main.')
  assert.equal(env.GITHUB_WORKFLOW_REF, workflow, 'Unexpected release workflow or workflow ref.')
  assert.equal(env.GITHUB_WORKFLOW_SHA, env.GITHUB_SHA, 'Workflow commit must match the tested source.')
  assert.equal(env.RUNNER_ENVIRONMENT, 'github-hosted', 'Use a GitHub-hosted runner.')
  assert.ok(env.GITHUB_SHA?.length === 40 && /^[0-9a-f]+$/.test(env.GITHUB_SHA), 'Missing exact commit SHA.')
  assert.equal(meta.name, packageName, 'Unexpected package name.')
  assert.equal(meta.repository?.url, `git+https://github.com/${repository}.git`, 'Unexpected npm repository.')
  assert.ok(meta.private !== true && meta.publishConfig === undefined, 'Package has unreviewed publishing settings.')
  versionParts(meta.version)
  const mode = env.RELEASE_MODE ?? 'verify'
  assert.ok(mode === 'verify' || mode === 'stage', 'Select verify or stage.')
  const expected = env.RELEASE_VERSION ?? ''
  if (mode === 'stage' || expected) {
    versionParts(expected)
    assert.equal(expected, meta.version, 'Requested version must match package.json exactly.')
  }
  if (mode === 'stage') {
    assert.equal(env.GITHUB_REF_PROTECTED, 'true', 'Staging requires a protected main branch.')
    assert.equal(env.GITHUB_ACTOR, owner, 'Only the owner may dispatch stage mode.')
    assert.equal(env.GITHUB_TRIGGERING_ACTOR, owner, 'Only the owner may rerun stage mode.')
    assert.ok(compare(expected, existingRelease) > 0, `Staging requires a new version newer than ${existingRelease}.`)
  }
  return { mode, version: meta.version }
}

export function checkRegistry(packument, version) {
  versionParts(version)
  assert.equal(packument?.name, packageName, 'Unexpected public registry response.')
  const entries = packument.versions
  assert.ok(entries && typeof entries === 'object' && !Array.isArray(entries), 'Missing public version history.')
  assert.ok(Object.keys(entries).length > 0, 'The npm package must already exist.')
  assert.ok(!Object.hasOwn(entries, version), `${version} is already published.`)
  for (const released of Object.keys(entries).filter(key => stable.test(key))) {
    assert.ok(compare(version, released) > 0, 'Staging would move latest behind a published stable version.')
  }
}

export async function checkPublicRegistry(version, request = fetch) {
  const response = await request(registryEndpoint, {
    headers: { Accept: 'application/vnd.npm.install-v1+json' },
    redirect: 'error',
    signal: AbortSignal.timeout(15_000),
  })
  assert.equal(response.status, 200, 'Could not verify the existing npm package. Staging is blocked.')
  checkRegistry(await response.json(), version)
}

export function checkPack(report, skills, version) {
  assert.ok(Array.isArray(report) && report.length === 1, 'Expected exactly one package.')
  const [entry] = report
  assert.equal(entry.name, packageName)
  assert.equal(entry.version, version)
  assert.equal(entry.filename, `${packageName}-${version}.tgz`)
  assert.ok(Array.isArray(entry.files))
  assert.ok(Array.isArray(skills) && skills.length > 0 && new Set(skills).size === skills.length)
  for (const name of skills) assert.match(name, /^[a-z]+(?:-[a-z]+)*$/)
  const files = [
    'LICENSE',
    'README.md', 'package.json', 'npm-shrinkwrap.json', 'bin/contextkiln.mjs', 'docs/npm-cli.md',
    'field-kits.json', 'lib/catalog.mjs', 'lib/install-command.js', 'skills/index.json',
    ...skills.map(name => 'skills/' + name + '/SKILL.md'),
  ].sort()
  assert.deepEqual(entry.files.map(file => file.path).sort(), files, 'Tarball contains missing or unexpected files.')
  assert.equal(entry.files.find(file => file.path === 'bin/contextkiln.mjs').mode & 0o111, 0o111)
  return entry
}

async function run(command) {
  const meta = read('package.json')
  const { mode, version } = checkGate(process.env, meta)
  const output = process.env.GITHUB_OUTPUT
  if (command === 'gate') {
    if (mode === 'stage') await checkPublicRegistry(version)
    console.log(`Approved for ${mode} checks: ${packageName}@${version} at ${process.env.GITHUB_SHA}`)
    if (output) appendFileSync(output, `mode=${mode}\n`)
    return
  }
  assert.equal(command, 'pack', 'Use gate or pack.')
  const folder = process.env.PACK_DIRECTORY
  assert.ok(folder, 'Missing PACK_DIRECTORY.')
  const skills = read('skills/index.json').skills.map(skill => skill.name)
  const report = file => JSON.parse(readFileSync(join(folder, file), 'utf8'))
  checkPack(report('dry-pack.json'), skills, version)
  const packed = checkPack(report('pack.json'), skills, version)
  const bytes = readFileSync(join(folder, packed.filename))
  assert.equal(packed.integrity, 'sha512-' + digest('sha512', bytes, 'base64'), 'Pack report integrity mismatch.')
  const sha256 = digest('sha256', bytes, 'hex')
  copyFileSync(join(folder, packed.filename), join(folder, 'contextkiln.tgz'))
  console.log(`Verified ${packed.files.length} allowed files. SHA-256: ${sha256}`)
  if (output) appendFileSync(output, `sha256=${sha256}\n`)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  run(process.argv[2]).catch(error => {
    console.error(error.message)
    process.exitCode = 1
  })
}
