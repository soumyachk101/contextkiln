/**
 * [INPUT]: Compares guide output to local examples, skill files and the pinned registry.
 * [OUTPUT]: Checks all command combinations, invalid arguments and example results.
 * [POS]: Verifies the offline command guide without invoking the installer.
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { agents, command, find, kits } from './kiln.mjs'
import { getSupportedAgents } from 'skills'

const root = new URL('../', import.meta.url)
const script = file => fileURLToPath(new URL(file, root))
const run = (file, ...args) => spawnSync(process.execPath, [script(file), ...args], {
  encoding: 'utf8', cwd: script('examples/'),
})
const guide = (...args) => run('scripts/kiln.mjs', ...args)
const skills = JSON.parse(readFileSync(script('skills/index.json'))).skills.map(s => s.name)

test('the catalog, package versions, field kits, README and both covers agree', () => {
  const result = run('scripts/validate-plugins.mjs')
  assert.equal(result.status, 0, result.stderr)
})

test('list kits from a different working directory', () => {
  assert.deepEqual(JSON.parse(guide('--json').stdout), kits)
  assert.deepEqual(kits.flatMap(kit => kit.skills).sort(), skills.toSorted())
})

test('search matches all terms, regardless of order and case', () => {
  assert.deepEqual(find('Selection disappearing').map(item => item.name), ['bug-repro'])
  assert.ok(find('keyboard').some(item => item.name === 'keyboard-path'))
  assert.deepEqual(JSON.parse(guide('find', 'no-such-skill', '--json').stdout), [])
  assert.throws(() => find('  '), /Try:/)
})

test('all kits and individual skills print only their own names for each target', () => {
  assert.deepEqual(agents.toSorted(), getSupportedAgents().map(agent => agent.id).sort())
  for (const agent of agents) {
    for (const kit of kits) {
      assert.equal(command(kit.name, agent), 'npx skills add soumyachk101/contextkiln --skill ' + kit.skills.join(' ') + ' -a ' + agent)
    }
    for (const skill of skills) {
      assert.equal(command(skill, agent, 'local'), 'npx skills add ../contextkiln --skill ' + skill + ' -a ' + agent)
    }
  }
})

test('a reviewed full SHA is preserved verbatim', () => {
  const sha = 'b123'.repeat(10)
  const info = JSON.parse(guide('debug', 'codex', sha, '--json').stdout)
  assert.equal(info.command, 'npx skills add soumyachk101/contextkiln@' + sha + ' --skill bug-repro test-matrix release-evidence -a codex')
})

test('bad input never produces a runnable command', () => {
  for (const args of [['*', 'codex'], ['__proto__', 'codex'], ['debug'], ['debug', 'codex;echo'], ['debug', 'codex', 'main'], ['debug', 'codex', 'local', '-g']]) {
    const result = guide(...args)
    assert.equal(result.status, 1, args.join(' '))
    assert.equal(result.stdout, '')
    assert.ok(result.stderr.trim())
  }
})

test('the local search fixture demonstrates both stale updates and a passing control', () => {
  const result = run('examples/search-race.mjs')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /Reset, then tea arrives +tea +\(empty\)/)
  assert.match(result.stdout, /Coffee arrives before older tea +tea +coffee/)
  assert.match(result.stdout, /Normal search for tea +tea +tea/)
})

test('the data fixture exposes skipped and repeated writes without changing a normal copy', () => {
  const result = run('examples/backfill.mjs')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /Offset over pending rows +1,2,5 +1,2,3,4,5/)
  assert.match(result.stdout, /Restart after writing +1,2,1,2,3,4,5 +1,2,3,4,5/)
  assert.match(result.stdout, /Uninterrupted copy +1,2,3,4,5 +1,2,3,4,5/)
})
