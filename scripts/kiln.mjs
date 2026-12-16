// Read-only guide. Print a command for review; never execute it.
import { readFileSync } from 'node:fs'

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')
export const kits = JSON.parse(read('field-kits.json'))
export const agents = ['claude-code', 'codex', 'cursor', 'opencode', 'kiro-cli', 'antigravity']
const slug = /^[a-z]+(?:-[a-z]+)*$/

const catalog = JSON.parse(read('skills/index.json')).skills.map(({ name }) => {
  if (!slug.test(name)) throw Error('Invalid skill name in catalog')
  const file = read('skills/' + name + '/SKILL.md')
  const description = file.match(/^description: +(.+)$/m)?.[1]
  if (!description) throw Error('Missing description for ' + name)
  return { name, description }
})

export function find(query) {
  const words = query.trim().toLowerCase().split(/\s+/)
  if (!words[0]) throw Error('Try: node scripts/kiln.mjs find keyboard')
  return catalog.filter(({ name, description }) => {
    const text = (name + ' ' + description).toLowerCase()
    return words.every(word => text.includes(word))
  })
}

export function command(selection, agent, revision) {
  const kit = kits.find(kit => kit.name === selection)
  const names = kit ? kit.skills : [selection]
  if (!names.length || !names.every(name => catalog.some(skill => skill.name === name))) {
    throw Error('Unknown skill or kit. Run node scripts/kiln.mjs to list them.')
  }
  if (!agents.includes(agent)) throw Error('Choose an agent: ' + agents.join(', '))

  let source = 'soumyachk101/contextkiln'
  if (revision === 'local') source = '../contextkiln'
  else if (revision !== undefined) {
    if (!/^[a-f0-9]{40}$/i.test(revision)) throw Error('Use local or a full 40-character commit SHA.')
    source += '@' + revision
  }
  return 'npx skills@1.11.0 add ' + source + ' --skill ' + names.join(' ') + ' -a ' + agent
}

function run(args) {
  const json = args.at(-1) === '--json'
  if (json) args.pop()
  if (!args.length || args[0] === '--help') {
    if (json) return JSON.stringify(kits, null, 2)
    return [
      'ContextKiln / Field kits',
      ...kits.map(kit => '\n' + kit.name + '  ' + kit.task + '\n  ' + kit.skills.join(' · ')),
      '\nFind:   node scripts/kiln.mjs find <words>',
      'Print:  node scripts/kiln.mjs <kit-or-skill> <agent> [local|commit-sha]',
      'Agents: ' + agents.join(', '),
      'Append --json for machine-readable output. Nothing is installed.',
      'Run local commands from a project next to the contextkiln checkout.',
    ].join('\n')
  }
  if (args[0] === 'find') {
    const results = find(args.slice(1).join(' '))
    if (json) return JSON.stringify(results, null, 2)
    return results.map(({ name, description }) => name + '  ' + description).join('\n') || 'No matching skills.'
  }
  if (args.length > 3) throw Error('Unexpected arguments. Try node scripts/kiln.mjs --help')
  const line = command(...args)
  return json ? JSON.stringify({ command: line }) : line
}

if (import.meta.main) {
  try {
    console.log(run(process.argv.slice(2)))
  } catch (error) {
    console.error(error.message)
    process.exitCode = 1
  }
}
