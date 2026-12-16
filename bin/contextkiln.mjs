#!/usr/bin/env node
import { lstatSync, readFileSync, realpathSync } from 'node:fs'
import { homedir } from 'node:os'
import { isAbsolute, parse, relative, resolve, sep } from 'node:path'
import { createInterface } from 'node:readline/promises'
import { fileURLToPath } from 'node:url'
import commands from '../lib/install-command.js'

const root = fileURLToPath(new URL('../', import.meta.url))
const json = file => JSON.parse(readFileSync(new URL('../' + file, import.meta.url), 'utf8'))
const version = json('package.json').version
const kits = json('field-kits.json')
const pins = json('skills/index.json')
const validSlug = /^[a-z]+(?:-[a-z]+)*$/
const skills = new Map(pins.skills.map(({ name, version: skillVersion }) => {
  if (!validSlug.test(name) || skillVersion !== version) throw Error('Packaged skill catalog is inconsistent.')
  const file = readFileSync(new URL('../skills/' + name + '/SKILL.md', import.meta.url), 'utf8')
  const description = file.match(/^description: +(.+)$/m)?.[1]?.trim()
  if (!description) throw Error('Missing skill description: ' + name)
  return [name, description]
}))
const agents = commands.agents
const editorNames = ['Claude Code', 'Codex', 'Cursor', 'OpenCode', 'Kiro CLI', 'Antigravity']
const interactive = Boolean(process.stdin.isTTY && process.stdout.isTTY)

function help() {
  console.log(`ContextKiln ${version} • ${skills.size} skills in ${kits.length} field kits

Usage
  contextkiln                        Pick a skill or kit interactively
  contextkiln list                   List skills and kits
  contextkiln find <words>           Search skill names and descriptions
  contextkiln add <skill-or-kit> --agent <target> [--yes]
  contextkiln --help | --version

Targets: ${agents.join(', ')}
Use from a project directory. Add previews the files and asks for approval.
Use --yes only to approve the displayed project-scoped copy noninteractively.
Nothing is installed by list, find, help, or opening the picker.`)
}

function list() {
  console.log(`Field kits (${kits.length})\n` + kits.map(kit => `  ${kit.name} — ${kit.task}\n    ${kit.skills.join(', ')}`).join('\n'))
  console.log(`\nIndividual skills (${skills.size})\n` + renderSkills([...skills]))
}
const renderSkills = rows => rows.map(([name, description]) => '  ' + name + ' — ' + description).join('\n')

function selection(value) {
  const kit = kits.find(({ name }) => name === value)
  if (kit && kit.skills.length && kit.skills.every(name => skills.has(name))) return kit.skills
  if (skills.has(value)) return [value]
  throw Error('Unknown skill or kit. Run contextkiln list.')
}

function addArgs(args) {
  const [name, ...flags] = args
  let agent
  let yes = false
  if (!name || name.startsWith('-')) throw Error('Specify a skill or kit: contextkiln add debug --agent codex')
  for (let i = 0; i < flags.length; i++) {
    const flag = flags[i]
    if (flag === '--yes' && !yes) yes = true
    else if ((flag === '--agent' || flag === '-a') && !agent && flags[i + 1] && !flags[i + 1].startsWith('-')) {
      agent = flags[++i]
    } else throw Error('Invalid add arguments. Run contextkiln --help.')
  }
  return { names: selection(name), agent, yes }
}

function projectRoot() {
  const cwd = realpathSync(process.cwd())
  if (cwd === parse(cwd).root || !relative(realpathSync(homedir()), cwd)) {
    throw Error('Open a project folder first. Refusing to install in your home directory or a drive root.')
  }
  return cwd
}

function pathInfo(path) {
  try { return lstatSync(path) } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }
}

function safeDirectory(cwd, folder) {
  const full = resolve(cwd, folder)
  const path = relative(cwd, full)
  if (!path || isAbsolute(path) || path === '..' || path.startsWith('..' + sep) || resolve(cwd, path) !== full) {
    throw Error('The editor returned an invalid project skills directory.')
  }
  let prefix = cwd
  for (const part of path.split(sep)) {
    prefix = resolve(prefix, part)
    const info = pathInfo(prefix)
    if (info && (info.isSymbolicLink() || !info.isDirectory())) {
      throw Error('Refusing to follow or replace a non-directory project path: ' + relative(cwd, prefix))
    }
  }
  return full
}

function verifyDestinations(cwd, target, names) {
  for (const folder of new Set(['.agents/skills', target.projectSkillsDir])) {
    const dir = safeDirectory(cwd, folder)
    for (const name of names) {
      const path = resolve(dir, name)
      if (pathInfo(path)) throw Error('Existing skill left unchanged: ' + relative(cwd, path))
    }
  }
}

async function approve(prompt, signal) {
  const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true })
  const stop = new AbortController()
  rl.once('SIGINT', () => stop.abort())
  rl.once('close', () => stop.abort())
  try {
    return await prompt(rl, AbortSignal.any([signal, stop.signal]))
  } finally {
    rl.close()
  }
}

async function add({ names, agent, yes }, signal, rl) {
  if (!agents.includes(agent)) throw Error('Choose one editor with --agent: ' + agents.join(', '))
  const cwd = projectRoot()
  const { getSupportedAgents, installSkills } = await import('skills')
  const target = getSupportedAgents().find(editor => editor.id === agent)
  if (!target) throw Error('The bundled installer does not support that editor.')
  verifyDestinations(cwd, target, names)

  console.log(`Project: ${cwd}\nEditor: ${editorNames[agents.indexOf(agent)]} (${agent})\nCopy to: ${target.projectSkillsDir}\n` +
    names.map(name => '  ' + name).join('\n'))
  if (target.universal) console.log('This editor uses the shared project skills folder.')
  if (!yes) {
    if (!interactive) throw Error('No files were changed. Review the selection and rerun with --yes to approve.')
    const question = async (prompt, opts) => (await prompt.question('Type install to approve, or press Enter to cancel: ', { signal: opts })).trim() === 'install'
    const accepted = rl ? await question(rl, signal) : await approve(question, signal)
    if (!accepted) { console.log('Cancelled. No files were changed.'); return }
  }
  if (signal.aborted) return
  verifyDestinations(cwd, target, names)
  const result = await installSkills(root, {
    cwd, signal, skills: names, agents: [agent], scope: 'project', mode: 'copy',
    lockfile: false, gitignore: false, telemetry: false, symlinks: 'reject', duplicates: 'error',
    config: { agents: { include: [agent] }, telemetry: false },
  })
  for (const item of result.installed) console.log('Copied ' + item.skill + ' → ' + relative(cwd, item.path))
  const installed = result.installed.map(item => item.skill).sort()
  if (result.failed.length || result.skipped.length ||
      installed.length !== names.length || !installed.every((name, i) => name === names.toSorted()[i])) {
    for (const row of result.failed) console.error(row.skill + ': ' + row.message)
    for (const row of result.skipped) console.error(row.skill + ': ' + row.reason)
    throw Error('Not all selected skills were installed. Check the reported copies before retrying.')
  }
  console.log('Open a new editor session in this project to use the skills.')
}

async function picker(signal) {
  console.log(`ContextKiln ${version} — Choose a skill or field kit\n`)
  for (const [i, kit] of kits.entries()) console.log(`  ${i + 1}. ${kit.name} — ${kit.task}`)
  console.log('\nType a kit number, kit name or skill name. Type ? to list skills.')
  await approve(async (rl, signal) => {
    let names
    while (!names) {
      const input = (await rl.question('Skill or kit (Enter to exit): ', { signal })).trim()
      if (!input) return
      if (input === '?') { console.log(renderSkills([...skills])); continue }
      const name = /^[1-9]\d*$/.test(input) ? kits[Number(input) - 1]?.name : input
      try { names = selection(name) } catch (error) { console.log(error.message) }
    }
    for (const [i, name] of editorNames.entries()) console.log(`  ${i + 1}. ${name} (${agents[i]})`)
    let agent
    while (!agent) {
      const input = (await rl.question('Editor (Enter to cancel): ', { signal })).trim()
      if (!input) { console.log('Cancelled.'); return }
      agent = /^[1-9]\d*$/.test(input) ? agents[Number(input) - 1] : agents.find(item => item === input)
      if (!agent) console.log('Choose an editor number or target name.')
    }
    await add({ names, agent }, signal, rl)
  }, signal)
}

async function run(args, signal) {
  const [verb, ...rest] = args
  if (!verb && interactive) return picker(signal)
  if ((!verb || verb === '--help' || verb === '-h' || verb === 'help') && !rest.length) return help()
  if ((verb === '--version' || verb === '-v') && !rest.length) { console.log(version); return }
  if (verb === 'list' && !rest.length) return list()
  if (verb === 'add') return add(addArgs(rest), signal)
  if (verb === 'find' && rest.length && !rest.some(word => word.startsWith('-'))) {
    const terms = rest.join(' ').toLowerCase().trim().split(/\s+/).filter(Boolean)
    if (!terms.length) throw Error('Enter search terms, for example: contextkiln find keyboard')
    const matches = [...skills].filter(([name, description]) => terms.every(term => (name + ' ' + description).toLowerCase().includes(term)))
    console.log(matches.length ? renderSkills(matches) : 'No matching skills.')
    return
  }
  throw Error('Unknown command or argument. Run contextkiln --help.')
}

const controller = new AbortController()
const cancel = () => controller.abort()
process.on('SIGINT', cancel)
try {
  await run(process.argv.slice(2), controller.signal)
} catch (error) {
  if (controller.signal.aborted || error.code === 'ERR_USE_AFTER_CLOSE' || error.code === 'ABORT_ERR') {
    console.log('Cancelled. Check the project if copying had already begun.')
    process.exitCode = 130
  } else {
    console.error('ContextKiln: ' + error.message)
    process.exitCode = 1
  }
} finally {
  process.off('SIGINT', cancel)
}
