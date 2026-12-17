/**
 * [INPUT]: Launches the CLI against disposable project and home directories.
 * [OUTPUT]: Checks offline discovery, portable instructions, previews, copies and refusals.
 * [POS]: Covers noninteractive use alongside the terminal picker tests.
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { lstatSync, mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath, pathToFileURL } from 'node:url'

const base = new URL('../', import.meta.url)
const file = path => fileURLToPath(new URL(path, base))
const meta = JSON.parse(readFileSync(file('package.json')))
const catalog = JSON.parse(readFileSync(file('skills/index.json')))
const names = ['bug-repro', 'release-evidence', 'test-matrix']
const kits = JSON.parse(readFileSync(file('field-kits.json')))
const kit = kits.find(item => item.name === 'debug')

function sandbox(t) {
  const root = mkdtempSync(join(tmpdir(), 'contextkiln-cli-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const project = join(root, 'target project')
  const home = join(root, 'test home')
  mkdirSync(project)
  mkdirSync(home)
  const fetchMark = join(root, 'unexpected-fetch')
  const offline = join(root, 'assert-bundled.mjs')
  writeFileSync(offline, "import { writeFileSync } from 'node:fs'; globalThis.fetch = () => { writeFileSync(process.env.FETCH_MARK, 'network'); throw Error('Unexpected fetch'); };\n")
  return {
    project, home, root,
    run(args, cwd = project) {
      return spawnSync(process.execPath, ['--import', pathToFileURL(offline).href, file('bin/contextkiln.mjs'), ...args], {
        cwd, encoding: 'utf8', timeout: 15000,
        env: { ...process.env, HOME: home, USERPROFILE: home, XDG_CONFIG_HOME: join(home, '.config'),
          FETCH_MARK: fetchMark, CI: '1', NO_COLOR: '1', DO_NOT_TRACK: '1' },
      })
    },
    clean() {
      assert.deepEqual(readdirSync(project), [])
      assert.deepEqual(readdirSync(home), [])
    },
    noNetwork() {
      assert.throws(() => lstatSync(fetchMark), { code: 'ENOENT' })
    },
  }
}

test('noninteractive no args, help, version, list, and find do not write', t => {
  const s = sandbox(t)
  for (const args of [[], ['--help']]) {
    const r = s.run(args)
    assert.equal(r.status, 0, r.stderr)
    assert.match(r.stdout, /Pick a skill or kit interactively/)
  }
  assert.equal(s.run(['--version']).stdout.trim(), meta.version)
  const index = s.run(['list'])
  assert.equal(index.status, 0, index.stderr)
  assert.ok(index.stdout.includes(`Field kits (${kits.length})`))
  assert.ok(index.stdout.includes(`Individual skills (${catalog.skills.length})`))
  for (const row of catalog.skills) assert.ok(index.stdout.includes('  ' + row.name + ' — '))
  const r = s.run(['find', 'STATE', 'disappearing'])
  assert.equal(r.status, 0, r.stderr)
  assert.match(r.stdout, /bug-repro/)
  assert.doesNotMatch(r.stdout, /release-evidence/)
  assert.equal(s.run(['find', 'not-a-skill']).stdout.trim(), 'No matching skills.')
  s.clean()
  s.noNetwork()
})

test('unreviewed noninteractive add is only a preview, including when install config asks for global', t => {
  const s = sandbox(t)
  writeFileSync(join(s.project, 'skills.config.yaml'), 'scope: global\nmode: symlink\ngitignore: always\n')
  const r = s.run(['add', 'debug', '--agent', 'codex'])
  assert.equal(r.status, 1)
  for (const name of kit.skills) assert.ok(r.stdout.includes(name))
  assert.match(r.stderr, /No files were changed/)
  assert.deepEqual(readdirSync(s.project), ['skills.config.yaml'])
  assert.deepEqual(readdirSync(s.home), [])
  s.noNetwork()
})

test('show prints the skill or kit prompts and prompt exports the exact Markdown body', t => {
  const s = sandbox(t)
  const debug = s.run(['show', 'debug'])
  assert.equal(debug.status, 0, debug.stderr)
  for (const name of kit.skills) assert.ok(debug.stdout.includes('Use ' + name + '. '))
  const single = s.run(['show', 'bug-repro'])
  assert.equal(single.status, 0, single.stderr)
  assert.equal(single.stdout.includes('Use test-matrix.'), false)
  for (const { name } of catalog.skills) {
    const result = s.run(['prompt', name])
    assert.equal(result.status, 0, result.stderr)
    const text = readFileSync(file('skills/' + name + '/SKILL.md'), 'utf8').replaceAll('\r\n', '\n')
    assert.equal(result.stdout, text.split('\n---\n').slice(1).join('\n---\n').trim() + '\n')
  }
  for (const args of [['prompt', 'debug'], ['prompt', '../index'], ['show', 'missing'], ['show', 'debug', '--yes']]) {
    const r = s.run(args)
    assert.equal(r.status, 1)
    assert.equal(r.stdout, '')
  }
  s.clean()
  s.noNetwork()
})

test('tool search and dry runs keep the filesystem empty even with several targets', t => {
  const s = sandbox(t)
  const matches = s.run(['agents', 'Copilot', 'github'])
  assert.equal(matches.status, 0, matches.stderr)
  assert.match(matches.stdout, /GitHub Copilot \(github-copilot\)/)
  assert.doesNotMatch(matches.stdout, /Gemini CLI/)
  assert.match(s.run(['agents', 'no-such-tool']).stdout, /contextkiln prompt/)
  const preview = s.run(['add', 'debug', '-a', 'gemini,github-copilot,universal,windsurf', '--dry-run'])
  assert.equal(preview.status, 0, preview.stderr)
  assert.match(preview.stdout, /Shared skills folder/)
  assert.equal(preview.stdout.match(/SKILL\.md/g).length, kit.skills.length * 2)
  assert.match(preview.stdout, /No files were changed/)
  s.clean()
  s.noNetwork()
})

test('multi-tool add validates every choice before copying and deduplicates shared paths', t => {
  const s = sandbox(t)
  for (const id of ['amp,', 'amp,unknown', 'amp,,zed', 'zed,*', 'universal,../home']) {
    assert.equal(s.run(['add', 'debug', '-a', id, '--yes']).status, 1)
  }
  assert.equal(s.run(['add', 'debug', '-a', 'zed', '--yes', '--dry-run']).status, 1)
  s.clean()
  const result = s.run(['add', 'debug', '-a', 'universal,zed,gemini,gemini-cli,windsurf,eve', '--yes'])
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /Editors: Universal, Zed, Gemini CLI\n/)
  assert.match(result.stdout, /Use bug-repro\./)
  for (const folder of ['.agents', '.windsurf', 'agent']) {
    assert.deepEqual(readdirSync(join(s.project, folder, 'skills')).sort(), names)
  }
  const blocked = s.run(['add', 'debug', '-a', 'openclaw,windsurf', '--yes'])
  assert.equal(blocked.status, 1)
  assert.throws(() => lstatSync(join(s.project, 'skills')), { code: 'ENOENT' })
  assert.deepEqual(readdirSync(s.home), [])
  s.noNetwork()
})

test('unsafe flags, unknown selection, omitted target, and home scope fail closed', t => {
  const s = sandbox(t)
  for (const args of [
    ['install', 'debug', '--yes'],
    ['add', '../debug', '--agent', 'codex', '--yes'],
    ['add', 'unknown', '--agent', 'codex', '--yes'],
    ['add', 'debug', '--yes'],
    ['add', 'debug', '--agent', '*', '--yes'],
    ['add', 'debug', '--agent', 'codex', '--global', '--yes'],
    ['add', 'debug', '--agent', 'codex', '--agent', 'cursor', '--yes'],
  ]) assert.equal(s.run(args).status, 1, args.join(' '))
  const r = s.run(['add', 'debug', '--agent', 'codex', '--yes'], s.home)
  assert.equal(r.status, 1, r.stderr)
  assert.match(r.stderr, /home directory/)
  s.clean()
  s.noNetwork()
})

test('confirmed debug kit copies exact bundled files without installer configuration, lock or gitignore changes', t => {
  const s = sandbox(t)
  const original = '.env\n'
  const config = 'scope: global\nmode: symlink\nlockfile: true\ngitignore: always\n'
  writeFileSync(join(s.project, '.gitignore'), original)
  writeFileSync(join(s.project, 'skills.config.yaml'), config)
  const r = s.run(['add', 'debug', '--agent', 'codex', '--yes'])
  assert.equal(r.status, 0, r.stderr || r.stdout)
  const disk = join(s.project, '.agents', 'skills')
  assert.deepEqual(readdirSync(disk).sort(), names)
  for (const name of names) {
    const actual = join(disk, name, 'SKILL.md')
    assert.equal(lstatSync(actual).isSymbolicLink(), false)
    assert.deepEqual(readFileSync(actual), readFileSync(file('skills/' + name + '/SKILL.md')))
  }
  assert.deepEqual(readdirSync(s.project).sort(), ['.agents', '.gitignore', 'skills.config.yaml'])
  assert.equal(readFileSync(join(s.project, '.gitignore'), 'utf8'), original)
  assert.equal(readFileSync(join(s.project, 'skills.config.yaml'), 'utf8'), config)
  assert.deepEqual(readdirSync(s.home), [])
  s.noNetwork()
})

test('single skill copies for a non-universal editor without touching the home folder', t => {
  const s = sandbox(t)
  const r = s.run(['add', 'keyboard-path', '--agent', 'claude-code', '--yes'])
  assert.equal(r.status, 0, r.stderr || r.stdout)
  const dest = join(s.project, '.claude', 'skills', 'keyboard-path', 'SKILL.md')
  assert.equal(lstatSync(dest).isSymbolicLink(), false)
  assert.deepEqual(readFileSync(dest), readFileSync(file('skills/keyboard-path/SKILL.md')))
  assert.deepEqual(readdirSync(s.home), [])
  s.noNetwork()
})

test('a name collision leaves existing files unchanged and does not copy the rest of a kit', t => {
  const s = sandbox(t)
  const folder = join(s.project, '.agents', 'skills', 'bug-repro')
  mkdirSync(folder, { recursive: true })
  const owned = join(folder, 'SKILL.md')
  writeFileSync(owned, 'Project-owned skill stays intact.\n')
  const r = s.run(['add', 'debug', '--agent', 'codex', '--yes'])
  assert.equal(r.status, 1, r.stdout)
  assert.match(r.stderr, /Existing skill left unchanged/)
  assert.deepEqual(readdirSync(join(s.project, '.agents', 'skills')), ['bug-repro'])
  assert.equal(readFileSync(owned, 'utf8'), 'Project-owned skill stays intact.\n')
  s.noNetwork()
})

test('a project skill path linked outside the project is rejected before copying', t => {
  const s = sandbox(t)
  const outside = join(s.root, 'outside')
  mkdirSync(outside)
  symlinkSync(outside, join(s.project, '.agents'), process.platform === 'win32' ? 'junction' : 'dir')
  const r = s.run(['add', 'debug', '--agent', 'codex', '--yes'])
  assert.equal(r.status, 1, r.stdout)
  assert.match(r.stderr, /non-directory project path/)
  assert.deepEqual(readdirSync(outside), [])
  s.noNetwork()
})

test('data and pipeline skills are searchable and install as separate kits', t => {
  const s = sandbox(t)
  const cases = [
    ['data', ['import-preview', 'backfill-replay', 'data-reconcile'], ['leading zeros', 'checkpoint', 'reconcile']],
    ['pipeline', ['flaky-test', 'build-drift', 'package-surface'], ['intermittent', 'checksums', 'tarball']],
  ]
  const expected = []
  const disk = join(s.project, '.agents', 'skills')
  for (const [name, members, queries] of cases) {
    for (const [i, query] of queries.entries()) {
      const result = s.run(['find', ...query.split(' ')])
      assert.equal(result.status, 0, result.stderr)
      assert.ok(result.stdout.includes('  ' + members[i] + ' — '), query)
    }
    const result = s.run(['add', name, '--agent', 'codex', '--yes'])
    assert.equal(result.status, 0, result.stderr)
    expected.push(...members)
    assert.deepEqual(readdirSync(disk).sort(), expected.toSorted())
    for (const skill of expected) {
      assert.deepEqual(readFileSync(join(disk, skill, 'SKILL.md')), readFileSync(file('skills/' + skill + '/SKILL.md')))
    }
  }
  assert.deepEqual(readdirSync(s.project), ['.agents'])
  assert.deepEqual(readdirSync(s.home), [])
  s.noNetwork()
})

test('agents lists every target advertised by the pinned Skills SDK without writing', async t => {
  const s = sandbox(t)
  const { getSupportedAgents } = await import('skills')
  const result = s.run(['agents'])
  assert.equal(result.status, 0, result.stderr)
  const ids = [...result.stdout.matchAll(/^\s+\d+\. .+ \(([a-z-]+)\)(?: · project only)?$/gm)]
    .map(match => match[1])
  assert.deepEqual(ids.toSorted(), getSupportedAgents().map(editor => editor.id).toSorted())
  assert.deepEqual(ids.slice(0, 6), ['claude-code', 'codex', 'cursor', 'opencode', 'kiro-cli', 'antigravity'])
  s.clean()
  s.noNetwork()
})

test('add accepts a new canonical editor and a known alias but never writes into the home', t => {
  const s = sandbox(t)
  for (const [id, dir] of [['grok', '.grok'], ['claude', '.claude']]) {
    const result = s.run(['add', 'bug-repro', '--agent', id, '--yes'])
    assert.equal(result.status, 0, result.stderr)
    assert.deepEqual(readFileSync(join(s.project, dir, 'skills', 'bug-repro', 'SKILL.md')),
      readFileSync(file('skills/bug-repro/SKILL.md')))
  }
  assert.deepEqual(readdirSync(s.project).sort(), ['.claude', '.grok'])
  assert.deepEqual(readdirSync(s.home), [])
  s.noNetwork()
})

test('Web Proof kit installs three original skill files without fetching anything', t => {
  const s = sandbox(t)
  const r = s.run(['add', 'web-proof', '--agent', 'codex', '--yes'])
  assert.equal(r.status, 0, r.stderr || r.stdout)
  const expected = ['claim-ledger', 'layered-story', 'native-upgrade']
  const disk = join(s.project, '.agents', 'skills')
  assert.deepEqual(readdirSync(disk).sort(), expected)
  for (const name of expected) {
    assert.deepEqual(readFileSync(join(disk, name, 'SKILL.md')), readFileSync(file('skills/' + name + '/SKILL.md')))
  }
  assert.deepEqual(readdirSync(s.home), [])
  s.noNetwork()
})
