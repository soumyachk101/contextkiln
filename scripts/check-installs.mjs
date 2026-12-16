// POSIX smoke test. Seed npm's cache with: npx --yes skills@1.11.0 --version
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { agents, command, kits } from './kiln.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
const cache = execFileSync('npm', ['config', 'get', 'cache'], { encoding: 'utf8' }).trim()
const scratch = mkdtempSync(join(tmpdir(), 'contextkiln-kits-'))
const labels = {
  'claude-code': 'Claude Code', codex: 'Codex', cursor: 'Cursor',
  opencode: 'OpenCode', 'kiro-cli': 'Kiro CLI', antigravity: 'Antigravity',
}

try {
  symlinkSync(root, join(scratch, 'contextkiln'), 'dir')
  for (const kit of kits) {
    for (const agent of agents) {
      const cwd = mkdtempSync(join(scratch, 'project-'))
      const home = mkdtempSync(join(scratch, 'home-'))
      const [npx, ...args] = command(kit.name, agent, 'local').split(' ')
      assert.equal(npx, 'npx')
      const out = execFileSync('npx', [
        '--offline', '--yes', ...args, '--project', '--no-telemetry', '--no-config', '--json', '-y',
      ], {
        cwd, timeout: 60000, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'],
        env: {
          PATH: process.env.PATH, HOME: home, CI: '1', NO_COLOR: '1', DO_NOT_TRACK: '1',
          npm_config_cache: cache, npm_config_update_notifier: 'false',
        },
      })
      const report = JSON.parse(out)
      assert.deepEqual(report.map(item => item.name).sort(), kit.skills.toSorted())
      const folder = { 'claude-code': '.claude', 'kiro-cli': '.kiro' }[agent] ?? '.agents'
      for (const item of report) {
        assert.equal(item.status, 'installed')
        assert.equal(item.scope, 'project')
        assert.deepEqual(item.agents, [labels[agent]])
        const file = join('skills', item.name, 'SKILL.md')
        const dest = join(cwd, folder, file)
        assert.equal(realpathSync(dest), join(realpathSync(cwd), folder, file))
        assert.deepEqual(readFileSync(dest), readFileSync(join(root, file)))
      }
    }
    console.log(kit.name + ': ' + agents.length + ' project installs verified')
  }
  console.log(kits.length * agents.length + ' local kit installs passed. Native editors not exercised.')
} finally {
  rmSync(scratch, { recursive: true, force: true })
}
