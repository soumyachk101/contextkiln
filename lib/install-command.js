/* Read-only formatter, shared by the browser and CLI. */
;(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory()
  else root.ContextKilnInstall = factory()
})(globalThis, function () {
  const agents = Object.freeze(['claude-code', 'codex', 'cursor', 'opencode', 'kiro-cli', 'antigravity'])
  const skillPattern = /^[a-z]+(?:-[a-z]+)*$/

  function format(names, agent, revision) {
    if (!Array.isArray(names) || names.length === 0 || !names.every(name => skillPattern.test(name))) {
      throw Error('Select at least one skill.')
    }
    if (!agents.includes(agent)) throw Error('Choose an agent: ' + agents.join(', '))
    let source = 'soumyachk101/contextkiln'
    if (revision === 'local') source = '../contextkiln'
    else if (revision !== undefined) {
      if (!/^[a-f0-9]{40}$/i.test(revision)) throw Error('Enter a full 40-character commit SHA.')
      source += '@' + revision
    }
    return 'npx skills@1.11.0 add ' + source + ' --skill ' + [...new Set(names)].join(' ') + ' -a ' + agent
  }

  return Object.freeze({ agents, format })
})
