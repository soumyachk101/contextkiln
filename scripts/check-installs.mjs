/**
 * [INPUT]: Reads target paths from the pinned Skills SDK and commands from the offline guide.
 * [OUTPUT]: Verifies every kit and target with both project installers in temporary directories.
 * [POS]: Exercises real file copies without starting editors, models or a network installer.
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { agents, command, kits } from './kiln.mjs'
import { targets } from '../lib/catalog.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
const skillsCLI = fileURLToPath(import.meta.resolve('skills/bin/cli.mjs'))
const { parse } = createRequire(import.meta.resolve('skills/package.json'))('yaml')
const registry = await targets()
assert.deepEqual(agents, registry.map(({ id }) => id))
const scratch = mkdtempSync(join(tmpdir(), 'contextkiln-kits-'))

// The Skills CLI reserializes Eve's YAML and removes the blank line after it.
function eveContent(bytes) {
  const [, yaml, body] = bytes.toString().match(/^---\r?\n([\s\S]+?)\r?\n---\r?\n(?:\r?\n)?([\s\S]*)$/)
  return { metadata: parse(yaml), body }
}

function check(kit, target, portable) {
  const cwd = mkdtempSync(join(scratch, 'project-'))
  const home = mkdtempSync(join(scratch, 'home-'))
  const run = args => execFileSync(process.execPath, args, {
    cwd, timeout: 60000, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'],
    env: {
      PATH: process.env.PATH, HOME: home, USERPROFILE: home, CI: '1', NO_COLOR: '1', DO_NOT_TRACK: '1',
      XDG_CONFIG_HOME: join(home, '.config'), npm_config_offline: 'true',
    },
  })
  if (portable) {
    const [npx, cli, ...args] = command(kit.name, target.id, 'local').split(' ')
    assert.equal(npx + ' ' + cli, 'npx skills')
    const report = JSON.parse(run([skillsCLI, ...args, '--project', '--no-telemetry', '--no-config', '--json', '-y']))
    assert.deepEqual(report.map(item => item.name).sort(), kit.skills.toSorted())
    for (const item of report) {
      assert.equal(item.status, 'installed')
      assert.equal(item.scope, 'project')
      assert.deepEqual(item.agents, [target.name])
    }
  } else {
    run([join(root, 'bin/contextkiln.mjs'), 'add', kit.name, '--agent', target.id, '--yes'])
  }
  for (const name of kit.skills) {
    const dest = join(realpathSync(cwd), target.projectSkillsDir, name, 'SKILL.md')
    assert.equal(realpathSync(dest), dest)
    const actual = readFileSync(dest)
    const source = readFileSync(join(root, 'skills', name, 'SKILL.md'))
    if (portable && target.id === 'eve') assert.deepEqual(eveContent(actual), eveContent(source), dest)
    else assert.deepEqual(actual, source, dest)
  }
}

try {
  symlinkSync(root, join(scratch, 'contextkiln'), process.platform === 'win32' ? 'junction' : 'dir')
  for (const kit of kits) {
    for (const target of registry) {
      check(kit, target, true)
      check(kit, target, false)
    }
    console.log(kit.name + ': ' + registry.length + ' project installs verified per installer')
  }
  console.log(kits.length * registry.length + ' combinations passed with each installer. Native editors not exercised.')
} finally {
  rmSync(scratch, { recursive: true, force: true })
}
