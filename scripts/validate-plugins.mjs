// Structural checks for the package layout. No package manager, network, or host login.
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = new URL('../', import.meta.url)
const read = path => readFileSync(new URL(path, root), 'utf8')
const json = path => JSON.parse(read(path))
const plugin = json('plugin.json')
assert.equal(plugin.$schema, 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json')
assert.equal(plugin.name, 'contextkiln')
assert.match(plugin.version, /^\d+\.\d+\.\d+$/)
assert.ok(plugin.description && plugin.author.name && plugin.keywords.length)
assert.equal(plugin.extensions['com.openai'].interface.displayName, 'ContextKiln')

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
assert.deepEqual(codex.plugins[0].source, { source: 'local', path: './' })
assert.equal(codex.plugins[0].policy.installation, 'AVAILABLE')

const skills = ['lessons', 'match-reference', 'prototypes', 'rewrite', 'tweak-panel', 'video-notes']
const dirs = readdirSync(fileURLToPath(new URL('skills/', root)), { withFileTypes: true })
assert.deepEqual(dirs.filter(entry => entry.isDirectory()).map(entry => entry.name).sort(), skills)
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
console.log('OK: portable, Claude and Cursor manifests; Claude and Codex marketplaces; OpenCode catalog; 6 skills.')
