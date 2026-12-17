/**
 * [INPUT]: Reads plugin manifests, skill files, the README and the Workshop catalog from disk.
 * [OUTPUT]: Reports catalog counts or fails on the first inconsistent entry.
 * [POS]: The guide tests and release workflow run this check without a network or editor.
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'
import { syncCatalog } from './explorer-data.mjs'
import { skills as records, targets } from '../lib/catalog.mjs'

const { parse } = createRequire(import.meta.resolve('skills/package.json'))('yaml')

const root = new URL('../', import.meta.url)
const read = path => readFileSync(new URL(path, root), 'utf8').replaceAll('\r\n', '\n')
const json = path => JSON.parse(read(path))
const plugin = json('plugin.json')
assert.equal(plugin.$schema, 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json')
assert.equal(plugin.name, 'contextkiln')
assert.match(plugin.version, /^\d+\.\d+\.\d+$/)
assert.ok(plugin.description && plugin.author.name && plugin.keywords.length)
assert.equal(plugin.extensions['com.openai'].interface.displayName, 'ContextKiln')

const pkg = json('package.json')
const lock = json('npm-shrinkwrap.json')
for (const manifest of [pkg, lock, lock.packages['']]) {
  assert.equal(manifest.name, plugin.name, 'npm name differs from plugin')
  assert.equal(manifest.version, plugin.version, 'npm version differs from plugin')
}
assert.equal(pkg.license, 'MIT', 'npm license differs from LICENSE')
assert.equal(lock.packages[''].license, pkg.license, 'npm license differs from shrinkwrap')
assert.match(read('LICENSE'), /^MIT License\n\nCopyright \(c\) \d{4} .+\n/)
assert.deepEqual(lock.packages[''].dependencies, pkg.dependencies, 'npm dependencies differ from shrinkwrap')
assert.ok(read('docs/npm-cli.md').includes(pkg.name + '-' + pkg.version + '.tgz'), 'stale CLI archive example')

for (const host of ['claude', 'cursor']) {
  const manifest = json('.' + host + '-plugin/plugin.json')
  for (const key of ['name', 'version', 'author', 'repository', 'description']) {
    assert.deepEqual(manifest[key], plugin[key], host + ': divergent ' + key)
  }
  assert.ok(!('skills' in manifest), host + ' should use default skills/ discovery')
}

const claude = json('.claude-plugin/marketplace.json')
const codex = json('.agents/plugins/marketplace.json')
for (const catalog of [claude, codex]) {
  assert.equal(catalog.name, 'contextkiln-tools')
  assert.equal(catalog.plugins.length, 1)
  assert.equal(catalog.plugins[0].name, plugin.name)
}
assert.equal(claude.plugins[0].source, './')
assert.equal(claude.plugins[0].description, plugin.description)
assert.equal(plugin.extensions['com.openai'].interface.longDescription, plugin.description)
assert.deepEqual(codex.plugins[0].source, { source: 'local', path: './' })
assert.equal(codex.plugins[0].policy.installation, 'AVAILABLE')

const dirs = readdirSync(fileURLToPath(new URL('skills/', root)), { withFileTypes: true })
const skills = dirs.filter(entry => entry.isDirectory()).map(entry => entry.name).sort()
assert.ok(skills.length > 0)
const catalog = json('skills/index.json')
assert.deepEqual(catalog.skills.map(entry => entry.name).sort(), skills)
for (const { name, files, version } of catalog.skills) {
  assert.deepEqual(files, ['SKILL.md'], name + ': unexpected OpenCode catalog files')
  assert.equal(version, plugin.version, name + ': update the OpenCode cache version')
  const text = read('skills/' + name + '/SKILL.md')
  const frontmatter = text.match(/^---\n([\s\S]+?)\n---\n(?=\s*\S)/)?.[1]
  assert.ok(frontmatter, name + ': expected front matter and instructions')
  const metadata = parse(frontmatter)
  const { description, body, prompt } = records.get(name)
  assert.equal(metadata.name, name)
  assert.equal(metadata.description, description, name + ': CLI and YAML descriptions differ')
  assert.ok(description.length <= 1024 && name.length <= 64, name + ': oversized skill metadata')
  assert.equal(body.split('\n').filter(line => line.startsWith('Use ' + name + '. ')).length, 1, name + ': expected one starter prompt')
  assert.ok(prompt.length <= 180, name + ': keep the starter prompt short')
}
const kits = json('field-kits.json')
assert.equal(new Set(kits.map(kit => kit.name)).size, kits.length, 'duplicate kit name')
assert.deepEqual(kits.flatMap(kit => kit.skills).sort(), skills, 'assign each skill to exactly one kit')
// npm renders the README outside the repository. Resolve its GitHub links against this checkout.
const readme = read('README.md').replaceAll(pkg.homepage + '/blob/main/', '')
for (const { name, task, skills: items } of kits) {
  assert.match(name, /^[a-z]+(?:-[a-z]+)*$/)
  assert.ok(!skills.includes(name), name + ': kit name shadows a skill')
  assert.ok(task?.trim() && items.length === 3, name + ': expected a task and three skills')
  const links = items.map(skill => '[' + skill + '](skills/' + skill + '/SKILL.md)')
  const row = '| **' + name + '** | ' + task + '<br>' + links.join(' · ') + ' |'
  assert.ok(readme.includes(row), name + ': kit contents differ from README')
}
const index = readme.split('## Skill index')[1]?.split('\n## ')[0] ?? ''
const links = [...index.matchAll(/\[([a-z-]+)\]\(skills\/([a-z-]+)\/SKILL\.md\)/g)]
for (const [, label, dir] of links) {
  assert.equal(label, dir, label + ': wrong skill link')
  const row = index.split('\n').find(line => line.startsWith('| [' + label + ']'))
  assert.ok(row?.includes('`/' + label + '` · `/contextkiln:' + label + '`'), label + ': incorrect chat commands')
}
assert.deepEqual(links.map(match => match[2]).sort(), skills, 'README skill links')
const raw = pkg.homepage.replace('github.com', 'raw.githubusercontent.com') + '/main/'
for (const file of ['assets/cover.webp', 'assets/cover-mobile.webp', 'assets/logo.webp', 'assets/debug.webp']) {
  assert.ok(readme.includes(raw + file), file + ': missing README image')
  assert.ok(statSync(new URL(file, root)).size > 0, file + ': empty README image')
}
const registry = await targets()
const shared = registry.filter(tool => tool.universal).length
assert.ok(readme.includes(skills.length + ' skills, ' + kits.length + ' field kits, ' + registry.length + ' install targets'), 'stale README summary')
assert.ok(readme.includes((registry.length - shared) + ' tool-specific targets') && readme.includes(shared + ' shared-directory targets'), 'stale tool counts')

await syncCatalog(true)

console.log('Verified manifests, commands, ' + skills.length + ' skills, ' + kits.length + ' kits and ' + registry.length + ' install targets.')
