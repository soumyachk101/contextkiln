// From the repository root (POSIX, Node >= 22.20, npm):
//   npx --yes skills@1.11.0 --version   # seed npm's cache once
//   node benchmarks/run.mjs            # retime, verify, redraw
//   node benchmarks/plot.mjs           # redraw from the stored measurements only
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { stripVTControlCharacters } from 'node:util';

const cli = 'skills@1.11.0';
const rounds = 9;
const root = process.argv[2] ? resolve(process.argv[2]) : fileURLToPath(new URL('../', import.meta.url));
const names = readdirSync(join(root, 'skills'), { withFileTypes: true })
  .filter(entry => entry.isDirectory()).map(entry => entry.name).sort();
assert.ok(names.includes('match-reference'));
const agents = {
  'claude-code': 'Claude Code', codex: 'Codex', cursor: 'Cursor', opencode: 'OpenCode',
  'kiro-cli': 'Kiro CLI', antigravity: 'Antigravity',
};
const scenarios = [
  { id: 'list', args: ['--list'] },
  { id: 'one', args: ['--skill', 'match-reference', '-a', 'codex', '--project', '-y', '--json'] },
  { id: 'all', args: ['--skill', '*', '-a', ...Object.keys(agents), '--project', '-y', '--json'] },
];

function execute(command, args, options = {}) {
  const start = performance.now();
  const result = spawnSync(command, args, { encoding: 'utf8', timeout: 60_000, ...options });
  const ms = Number((performance.now() - start).toFixed(2));
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(result.stderr || result.stdout || 'CLI did not exit normally');
  return { ms, output: result.stdout.trim() };
}

const npm = execute('npm', ['--version']).output;
const cache = resolve(execute('npm', ['config', 'get', 'cache']).output);
const scratch = mkdtempSync(join(tmpdir(), 'contextkiln-'));
const source = join(scratch, 'source');
const inputs = {};
const samples = { list: [], one: [], all: [] };

function run({ id, args }) {
  const cwd = mkdtempSync(join(scratch, 'project-'));
  const home = mkdtempSync(join(scratch, 'home-'));
  const env = {
    PATH: process.env.PATH, HOME: home, CI: '1', NO_COLOR: '1', DO_NOT_TRACK: '1',
    npm_config_cache: cache, npm_config_update_notifier: 'false',
  };
  const { ms, output } = execute('npx', [
    '--offline', '--yes', cli, 'add', source, '--no-telemetry', '--no-config', ...args,
  ], { cwd, env });

  // Check the result outside the timed interval. Never chart a partial or failed run.
  if (id === 'list') {
    const lines = stripVTControlCharacters(output).split(/\r?\n/).map(line => line.replace(/^[│|\s]+/, '').trim());
    assert.deepEqual(lines.filter(line => /^[a-z]+(?:-[a-z]+)*$/.test(line)).sort(), names);
    assert.deepEqual(readdirSync(cwd), []);
  } else {
    const expected = id === 'one' ? ['match-reference'] : names;
    const targets = id === 'one' ? ['Codex'] : Object.values(agents).sort();
    const report = JSON.parse(output);
    assert.deepEqual(report.map(item => item.name).sort(), expected);
    for (const item of report) {
      assert.equal(item.status, 'installed');
      assert.equal(item.scope, 'project');
      assert.deepEqual(item.agents.sort(), targets);
    }
    const folders = id === 'one' ? ['.agents'] : ['.agents', '.claude', '.kiro'];
    for (const folder of folders) {
      const dir = join(cwd, folder, 'skills');
      assert.deepEqual(readdirSync(dir).sort(), expected);
      for (const name of expected) {
        const file = join(name, 'SKILL.md');
        assert.deepEqual(readFileSync(join(dir, file)), readFileSync(join(source, 'skills', file)));
      }
    }
  }
  return ms;
}

try {
  // Copy only the portable skills so other plugin manifests and artwork cannot affect discovery.
  mkdirSync(join(source, 'skills'), { recursive: true });
  const skillDirs = readdirSync(join(root, 'skills'), { withFileTypes: true })
    .filter(entry => entry.isDirectory()).map(entry => entry.name).sort();
  assert.deepEqual(skillDirs, names);
  for (const name of skillDirs) {
    cpSync(join(root, 'skills', name), join(source, 'skills', name), { recursive: true });
  }
  for (const name of names) {
    const file = readFileSync(join(source, 'skills', name, 'SKILL.md'));
    inputs[name] = { bytes: file.length, sha256: createHash('sha256').update(file).digest('hex') };
  }

  for (const scenario of scenarios) run(scenario);
  for (let round = 0; round < rounds; round++) {
    for (let i = 0; i < scenarios.length; i++) {
      const scenario = scenarios[(i + round) % scenarios.length];
      samples[scenario.id].push(run(scenario));
    }
  }
  const results = {
    measuredAtUTC: new Date().toISOString(),
    runtime: { node: process.version, npm, cli, platform: process.platform, arch: process.arch },
    method: {
      source: 'Local copy of skills/ only; fresh project and home per command; warm npm cache; npx --offline.',
      timing: 'Wall time from spawning npx to exit, including startup. Setup and assertions excluded.',
      order: 'Rotate list, one, all by one place each round. Discard one warm-up per scenario.',
      rounds, units: 'ms', scenarios,
    },
    inputs, samples,
  };
  writeFileSync(new URL('results.json', import.meta.url), JSON.stringify(results, null, 2) + '\n');
  console.log(rounds * scenarios.length + ' measured invocations passed; 3 warm-ups excluded.');
} finally {
  rmSync(scratch, { recursive: true, force: true });
}
await import('./plot.mjs');
