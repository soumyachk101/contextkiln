import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

const file = name => new URL('../' + name, import.meta.url)
const read = name => readFileSync(file(name), 'utf8').replaceAll('\r\n', '\n')
const json = name => JSON.parse(read(name))
const result = 'explorer/catalog.js'

export function catalogJS() {
  const { version } = json('plugin.json')
  const { skills } = json('skills/index.json')
  const kits = json('field-kits.json')
  const rows = skills.map(({ name }) => {
    const [, header, body] = read('skills/' + name + '/SKILL.md').match(/^---\n([\s\S]+?)\n---\n([\s\S]*)$/) ?? []
    assert.ok(header && body, name + ': expected a skill file')
    const description = header.match(/^description: +(.+)$/m)?.[1]
    assert.ok(description, name + ': expected a description')
    return { name, description, body: body.trim() }
  })
  const data = { version, kits, skills: rows }
  return '// Generated from the version, field kits and skill files. Run node scripts/explorer-data.mjs.\n'
    + 'globalThis.ContextKilnCatalog = ' + JSON.stringify(data, null, 2) + '\n'
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.argv.includes('--check')) {
    assert.ok(read(result) === catalogJS(), 'Explorer catalog stale; run node scripts/explorer-data.mjs')
    console.log('Explorer catalog matches all skill files.')
  } else {
    writeFileSync(file(result), catalogJS())
  }
}
