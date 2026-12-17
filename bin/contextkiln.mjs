#!/usr/bin/env node
/**
 * [INPUT]: Reads bundled instructions and the pinned target registry from lib/catalog.mjs.
 * [OUTPUT]: Prints discovery results, chat prompts and previews or copies reviewed skills.
 * [POS]: The npm entry point owns scope and file writes. The offline Workshop only prints commands.
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import { lstatSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { isAbsolute, join, parse, relative, resolve, sep } from 'node:path'
import { createInterface } from 'node:readline/promises'
import { version, skills, kits, quickPicks, targets as catalog, findSkills } from '../lib/catalog.mjs'

const aliases = new Map([
  ['claude', 'claude-code'], ['copilot', 'github-copilot'], ['gemini', 'gemini-cli'],
  ['kiro', 'kiro-cli'], ['qwen', 'qwen-code'],
])
const interactive = Boolean(process.stdin.isTTY && process.stdout.isTTY)

function help() {
  console.log(`ContextKiln ${version} • ${skills.size} skills in ${kits.length} field kits

Usage
  contextkiln                        Pick a skill or kit interactively
  contextkiln list                   List skills and kits
  contextkiln agents [words]         List or search tools and their IDs
  contextkiln find <words>           Search skill names and descriptions
  contextkiln show <skill-or-kit>    See starter prompts for installed skills
  contextkiln prompt <skill>         Print full instructions for a chat without skills
  contextkiln add <skill-or-kit> --agent <id[,id...]> [--dry-run | --yes]
  contextkiln --help | --version

Add writes to the current project only. Use --yes only to approve a reviewed project copy.
Preview with --dry-run. For a global install, use the interactive picker.
Try: contextkiln add debug --agent gemini-cli,github-copilot --dry-run
Nothing is installed by agents, list, find, show, prompt, help, or opening the picker.`)
}

function list() {
  console.log(`Field kits (${kits.length})\n` + kits.map(kit => `  ${kit.name} — ${kit.task}\n    ${kit.skills.join(', ')}`).join('\n'))
  console.log(`\nIndividual skills (${skills.size})\n` + renderSkills([...skills.values()]))
}
const renderSkills = rows => rows.map(({ name, description }) => '  ' + name + ' — ' + description).join('\n')

function selection(value) {
  const kit = kits.find(({ name }) => name === value)
  if (kit) return kit.skills
  if (skills.has(value)) return [value]
  throw Error('Unknown skill or kit. Run contextkiln list.')
}

function show(value) {
  const rows = selection(value).map(name => skills.get(name))
  console.log('Try one prompt at a time in your agent chat after installing the skill.\n')
  console.log(rows.map(({ name, prompt }) => name + '\n' + prompt).join('\n\n'))
}

function addArgs(args) {
  const [name, ...flags] = args
  let agent
  let yes = false
  let dryRun = false
  if (!name || name.startsWith('-')) throw Error('Specify a skill or kit: contextkiln add debug --agent codex')
  for (let i = 0; i < flags.length; i++) {
    const flag = flags[i]
    if (flag === '--yes' && !yes && !dryRun) yes = true
    else if (flag === '--dry-run' && !dryRun && !yes) dryRun = true
    else if ((flag === '--agent' || flag === '-a') && !agent && flags[i + 1] && !flags[i + 1].startsWith('-')) {
      agent = flags[++i]
    } else throw Error('Invalid add arguments. Run contextkiln --help.')
  }
  return { names: selection(name), agent, yes, dryRun }
}

function scopedRoot(scope) {
  const home = homedir()
  if (!isAbsolute(home)) throw Error('Could not identify an absolute home directory.')
  const homeRoot = realpathSync(home)
  if (scope === 'global' && !lstatSync(home).isDirectory()) throw Error('Refusing a non-directory or linked home path.')
  const root = scope === 'global' ? homeRoot : process.cwd()
  const base = realpathSync(root)
  if (base === parse(base).root || (scope === 'project' && base === homeRoot)) {
    throw Error('Open a project folder first. Refusing to install in your home directory or a drive root.')
  }
  return { base, homeRoot: resolve(home) }
}

function pathInfo(path) {
  try { return lstatSync(path) } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }
}

function inside(base, target) {
  const part = relative(base, target)
  return Boolean(part && !isAbsolute(part) && part !== '..' && !part.startsWith('..' + sep))
}

function safeDirectory(base, folder, create = false, scopeLabel = 'project') {
  if (!lstatSync(base).isDirectory() || realpathSync(base) !== base) {
    throw Error('The install root changed while ContextKiln was running.')
  }
  const full = resolve(base, folder)
  if (!inside(base, full)) throw Error('Invalid skills directory.')
  let prefix = base
  for (const part of relative(base, full).split(sep)) {
    prefix = resolve(prefix, part)
    let entry = pathInfo(prefix)
    if (!entry && create) {
      try { mkdirSync(prefix) } catch (error) {
        if (error.code !== 'EEXIST') throw error
      }
      entry = lstatSync(prefix)
    }
    if (entry && !entry.isDirectory()) {
      throw Error('Refusing to follow or replace a non-directory ' + scopeLabel + ' path: ' + relative(base, prefix))
    }
  }
  return full
}

function findTarget(input, targets, numbers = false) {
  const word = input.trim().toLowerCase().replace(/[ _]+/g, '-')
  if (numbers && /^[1-9]\d*$/.test(word)) return targets[Number(word) - 1]
  return targets.find(({ id }) => id === (aliases.get(word) ?? word))
}

function matchTargets(query, targets) {
  const terms = query.toLowerCase().trim().split(/\s+/)
  return targets.filter(({ name, id }) => terms.every(term => (name + ' ' + id).toLowerCase().includes(term)))
}

function selectTargets(input, targets, numbers = false) {
  const selected = input.split(',').map(item => findTarget(item, targets, numbers))
  return selected.every(Boolean) ? [...new Set(selected)] : null
}

function showTargets(targets, visible = targets) {
  for (const target of visible) {
    const suffix = target.globalSkillsDir ? '' : ' · project only'
    console.log('  ' + (targets.indexOf(target) + 1) + '. ' + target.name + ' (' + target.id + ')' + suffix)
  }
}

function planCopy(targets, names, scope) {
  const { base, homeRoot } = scopedRoot(scope)
  const dirs = new Map()
  for (const target of targets) {
    let folder = target.projectSkillsDir
    if (scope === 'global') {
      if (!target.globalSkillsDir) throw Error(target.name + ' is project only.')
      if (!isAbsolute(target.globalSkillsDir) || !inside(homeRoot, target.globalSkillsDir)) {
        throw Error(target.name + ' has a skills path outside your home directory. Nothing was copied.')
      }
      folder = relative(homeRoot, target.globalSkillsDir)
    } else if (!folder || isAbsolute(folder)) {
      throw Error('Invalid project skills directory for ' + target.name)
    }
    // Only paths from the pinned registry are accepted. Reject traversal and
    // special path segments even when a user-provided SDK override is present.
    if (folder.split(/[\\/]/).some(part =>
      !part || part === '.' || part === '..' || /[<>:"|?*\x00-\x1f]/.test(part) ||
      (process.platform === 'win32' && (/[ .]$/.test(part) || /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(part))))) {
      throw Error('Invalid skills directory for ' + target.name)
    }
    const dir = safeDirectory(base, folder, false, scope)
    const key = process.platform === 'win32' ? dir.toLowerCase() : dir
    if (!dirs.has(key)) dirs.set(key, { dir, names, targets: [] })
    dirs.get(key).targets.push(target.name)
  }
  return { base, entries: [...dirs.values()], scope, names }
}

function checkDestinations(plan) {
  const { base, entries, scope, names } = plan
  const folders = new Set(entries.map(entry => entry.dir))
  // Refuse to duplicate a skill already visible in the conventional shared
  // directory, even if the selected editor has its own skills directory.
  folders.add(resolve(base, '.agents/skills'))
  for (const folder of folders) {
    const dir = safeDirectory(base, folder, false, scope)
    for (const name of names) {
      if (pathInfo(join(dir, name))) throw Error('Existing skill left unchanged: ' + join(dir, name))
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

async function add({ names, targets, scope = 'project', yes, dryRun }, signal, rl) {
  const plan = planCopy(targets, names, scope)
  checkDestinations(plan)
  const label = scope === 'global' ? 'Global (home)' : 'Project'
  console.log(label + ': ' + plan.base)
  for (const { dir, names, targets } of plan.entries) {
    console.log('Editors: ' + targets.join(', ') + '\nCopy to: ' + dir)
    if (targets.length > 1) console.log('Shared skills folder; one copy per skill.')
    for (const name of names) console.log('  ' + join(dir, name, 'SKILL.md'))
  }
  if (dryRun) {
    console.log('Dry run. No files were changed.')
    return
  }
  if (!yes) {
    if (!interactive) throw Error('No files were changed. Review the selection and rerun with --yes to approve.')
    const keyword = scope === 'global' ? 'install global' : 'install'
    const question = async (prompt, opts) =>
      (await prompt.question('Type ' + keyword + ' to approve, or press Enter to cancel: ', { signal: opts })).trim() === keyword
    const accepted = rl ? await question(rl, signal) : await approve(question, signal)
    if (!accepted) { console.log('Cancelled. No files were changed.'); return }
  } else if (scope === 'global') {
    throw Error('Global installs require interactive approval.')
  }
  if (signal.aborted) return
  checkDestinations(plan)
  // ContextKiln packages one Markdown file per skill. Copy it exclusively so
  // a directory or file created since the preview is never replaced.
  for (const { dir, names } of plan.entries) {
    safeDirectory(plan.base, dir, true, scope)
    for (const name of names) {
      const dest = join(dir, name)
      mkdirSync(dest)
      safeDirectory(plan.base, dest, false, scope)
      const file = join(dest, 'SKILL.md')
      const source = new URL('../skills/' + name + '/SKILL.md', import.meta.url)
      writeFileSync(file, readFileSync(source), { flag: 'wx' })
      console.log('Copied ' + name + ' → ' + file)
    }
  }
  console.log('Try this in chat: ' + skills.get(names[0]).prompt)
  console.log('Open a new session in the selected editor or CLI to use the skills.')
}

async function chooseTargets(rl, signal) {
  const targets = await catalog()
  console.log('\nChoose by number or editor ID. Separate multiple choices with commas.')
  console.log('Type ? to see all ' + targets.length + ' targets or /word to search.')
  showTargets(targets, targets.slice(0, quickPicks.length))
  while (true) {
    const input = (await rl.question('Editors (Enter to cancel): ', { signal })).trim()
    if (!input) return null
    if (input === '?') { showTargets(targets); continue }
    if (input.startsWith('/')) {
      const matches = matchTargets(input.slice(1), targets)
      if (matches.length) showTargets(targets, matches)
      else console.log('No matching editors. Try universal for .agents/skills or use contextkiln prompt <skill>.')
      continue
    }
    const selected = selectTargets(input, targets, true)
    if (selected) return selected
    console.log('At least one choice is unknown. Use listed numbers or IDs; no wildcard selection.')
  }
}

async function chooseScope(rl, signal) {
  while (true) {
    const choice = (await rl.question(
      'Scope (Enter = project, global = home, q = cancel): ', { signal })).trim().toLowerCase()
    if (!choice || choice === 'project') return 'project'
    if (choice === 'global') return 'global'
    if (choice === 'q') return null
  }
}

async function picker(signal) {
  console.log(`ContextKiln ${version} — Choose a skill or field kit\n`)
  for (const [i, kit] of kits.entries()) console.log(`  ${i + 1}. ${kit.name} — ${kit.task}`)
  console.log('\nType a kit number, kit name or skill name. Type ? to list skills or /word to search.')
  await approve(async (rl, signal) => {
    let names
    while (!names) {
      const input = (await rl.question('Skill or kit (Enter to exit): ', { signal })).trim()
      if (!input) return
      if (input === '?' || input.startsWith('/')) {
        const query = input.slice(1).trim()
        console.log(renderSkills(query ? findSkills(query) : [...skills.values()]) || 'No matching skills.')
        continue
      }
      const name = /^[1-9]\d*$/.test(input) ? kits[Number(input) - 1]?.name : input
      try { names = selection(name) } catch (error) { console.log(error.message) }
    }
    const targets = await chooseTargets(rl, signal)
    if (!targets) { console.log('Cancelled.'); return }
    const scope = await chooseScope(rl, signal)
    if (!scope) { console.log('Cancelled.'); return }
    await add({ names, targets, scope }, signal, rl)
  }, signal)
}

async function run(args, signal) {
  const [verb, ...rest] = args
  if (!verb && interactive) return picker(signal)
  if ((!verb || verb === '--help' || verb === '-h' || verb === 'help') && !rest.length) return help()
  if ((verb === '--version' || verb === '-v') && !rest.length) { console.log(version); return }
  if (verb === 'list' && !rest.length) return list()
  if (verb === 'show' && rest.length === 1) return show(rest[0])
  if (verb === 'prompt' && rest.length === 1) {
    const skill = skills.get(rest[0])
    if (!skill) throw Error('Choose one skill. Run contextkiln list to see the IDs.')
    console.log(skill.body)
    return
  }
  if (verb === 'agents' && !rest.some(word => word.startsWith('-'))) {
    const targets = await catalog()
    const visible = matchTargets(rest.join(' '), targets)
    console.log('Editor targets (' + visible.length + ')')
    showTargets(targets, visible)
    if (!visible.length) console.log('No matches. Use universal for .agents/skills or contextkiln prompt <skill> for chat.')
    return
  }
  if (verb === 'add') {
    const { names, agent, yes, dryRun } = addArgs(rest)
    const targets = agent && selectTargets(agent, await catalog())
    if (!targets) throw Error('Choose valid IDs with --agent. Run contextkiln agents for the list.')
    return add({ names, targets, yes, dryRun }, signal)
  }
  if (verb === 'find' && rest.length && !rest.some(word => word.startsWith('-'))) {
    const matches = findSkills(rest.join(' '))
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
