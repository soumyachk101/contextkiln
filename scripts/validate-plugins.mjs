// Structural checks for the package layout. No package manager, network, or host login.
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { catalogJS } from './explorer-data.mjs'

const root = new URL('../', import.meta.url)
const read = path => readFileSync(new URL(path, root), 'utf8')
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
  const text = read('skills/' + name + '/SKILL.md').replaceAll('\r\n', '\n')
  const frontmatter = text.match(/^---\n([\s\S]+?)\n---\n(?=\s*\S)/)?.[1]
  assert.ok(frontmatter, name + ': expected front matter and instructions')
  assert.equal(frontmatter.match(/^name:\s*(\S+)$/m)?.[1], name)
  assert.match(frontmatter, /^description: +\S.+$/m)
}
const kits = json('field-kits.json')
assert.equal(new Set(kits.map(kit => kit.name)).size, kits.length, 'duplicate kit name')
assert.deepEqual(kits.flatMap(kit => kit.skills).sort(), skills, 'assign each skill to exactly one kit')
const readme = read('README.md')
for (const { name, task, skills: items } of kits) {
  assert.match(name, /^[a-z]+(?:-[a-z]+)*$/)
  assert.ok(!skills.includes(name), name + ': kit name shadows a skill')
  assert.ok(task?.trim() && items.length, name + ': missing kit task or skills')
  const links = items.map(skill => '[' + skill + '](skills/' + skill + '/SKILL.md)')
  const row = '| **' + name + '** | ' + task + ' | ' + links.join(' · ') + ' |'
  assert.ok(readme.includes(row), name + ': kit contents differ from README')
}
const index = readme.split('## Skill index')[1]?.split('\n## ')[0] ?? ''
const links = [...index.matchAll(/\[([a-z-]+)\]\(skills\/([a-z-]+)\/SKILL\.md\)/g)]
for (const [, label, dir] of links) assert.equal(label, dir, label + ': wrong skill link')
assert.deepEqual(links.map(match => match[2]).sort(), skills, 'README skill links')
const counts = skills.length + ' skills  /  ' + kits.length + ' field kits'
for (const file of ['assets/cover.svg', 'assets/cover-mobile.svg']) {
  assert.ok(read(file).includes(counts.toUpperCase()), file + ': stale cover')
}
assert.ok(readme.includes(skills.length + ' skills, ' + kits.length + ' field kits'), 'stale README summary')

assert.ok(read('explorer/catalog.js') === catalogJS(), 'Explorer catalog stale; run node scripts/explorer-data.mjs')

console.log('OK: portable, Claude and Cursor manifests; Claude and Codex marketplaces; OpenCode catalog; ' + skills.length + ' skills, ' + kits.length + ' field kits.')
