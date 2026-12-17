/**
 * [INPUT]: Reads the version, kits, skill index and SKILL.md files from the package root.
 * [OUTPUT]: Exports the checked catalog, search and a lazily loaded list of install targets.
 * [POS]: Keeps the bundled CLI, guide and Workshop generator on the same skill definitions.
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import { readFileSync } from 'node:fs'

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8').replaceAll('\r\n', '\n')
const json = file => JSON.parse(read(file))
const slug = /^[a-z]+(?:-[a-z]+)*$/
export const { version } = json('package.json')
export const kits = json('field-kits.json')
export const quickPicks = ['claude-code', 'codex', 'cursor', 'opencode', 'kiro-cli', 'antigravity']

function loadSkill({ name, version: pin, files }) {
  if (!slug.test(name) || pin !== version || files?.length !== 1 || files[0] !== 'SKILL.md') {
    throw Error('Inconsistent skill index entry: ' + name)
  }
  const file = read('skills/' + name + '/SKILL.md')
  const [, header, body] = file.match(/^---\n([\s\S]+?)\n---\n([\s\S]*)$/) ?? []
  const description = header?.match(/^description: +(.+)$/m)?.[1]?.trim()
  const prompt = body?.match(/^## Example\n\n(Use .+)$/m)?.[1]
  if (header?.match(/^name: +(\S+)$/m)?.[1] !== name || !description || !prompt?.startsWith('Use ' + name + '. ')) {
    throw Error('Check the name, description and example prompt for ' + name)
  }
  return { name, description, prompt, body: body.trim() }
}

const rows = json('skills/index.json').skills.map(loadSkill)
export const skills = new Map(rows.map(row => [row.name, row]))
if (!rows.length || skills.size !== rows.length) throw Error('Empty or duplicate skill index.')
const ids = new Set()
const assigned = new Set()
for (const kit of kits) {
  if (!slug.test(kit.name) || ids.has(kit.name) || skills.has(kit.name) || !kit.skills?.length) {
    throw Error('Invalid field kit: ' + kit.name)
  }
  ids.add(kit.name)
  for (const name of kit.skills) {
    if (!skills.has(name) || assigned.has(name)) throw Error('Unknown or repeated kit member: ' + name)
    assigned.add(name)
  }
}
if (assigned.size !== skills.size) throw Error('Every skill must belong to a kit.')

export function findSkills(query) {
  const words = query.trim().toLowerCase().split(/\s+/)
  if (!words[0]) throw Error('Enter a search term, for example "keyboard".')
  return rows.filter(({ name, description }) => {
    const text = (name + ' ' + description).toLowerCase()
    return words.every(word => text.includes(word))
  })
}

// Read machine-specific install paths at runtime. Only IDs and labels belong in the Workshop.
export async function targets() {
  const { getSupportedAgents } = await import('skills')
  const registry = getSupportedAgents()
  const byId = new Map(registry.map(target => [target.id, target]))
  if (registry.length !== byId.size || quickPicks.some(id => !byId.has(id))) {
    throw Error('The Skills registry has changed. Check the pinned dependency.')
  }
  return [
    ...quickPicks.map(id => byId.get(id)),
    ...registry.filter(({ id }) => !quickPicks.includes(id)).sort((a, b) => a.name.localeCompare(b.name, 'en')),
  ]
}
