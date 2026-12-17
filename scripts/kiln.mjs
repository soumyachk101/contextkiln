/**
 * [INPUT]: Uses the shared skill reader and offline target formatter.
 * [OUTPUT]: Lists kits, searches skills and prints project install commands.
 * [POS]: Works from an extracted checkout without installing dependencies or writing files.
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import { kits, skills, findSkills } from '../lib/catalog.mjs'
import install from '../lib/install-command.js'

export { kits }
export const { agents } = install

export function find(query) {
  if (!query.trim()) throw Error('Try: node scripts/kiln.mjs find keyboard')
  return findSkills(query).map(({ name, description }) => ({ name, description }))
}

export function command(selection, agent, revision) {
  const kit = kits.find(kit => kit.name === selection)
  const names = kit ? kit.skills : [selection]
  if (!names.length || !names.every(name => skills.has(name))) {
    throw Error('Unknown skill or kit. Run node scripts/kiln.mjs to list them.')
  }
  return install.format(names, agent, revision)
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
