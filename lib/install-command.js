/**
 * [INPUT]: Uses the Workshop snapshot in a checkout or the bundled index and Skills SDK in npm.
 * [OUTPUT]: Exposes an immutable ID list and a portable project command formatter.
 * [POS]: The offline guide and browser share this formatter. Neither executes its output.
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
;(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    // Keep the CommonJS helper usable from npm without shipping the entire Workshop.
    const snapshot = require('node:path').join(__dirname, '../explorer/catalog.js')
    module.exports = factory(require('node:fs').existsSync(snapshot) ? require(snapshot) : {
      agents: require('skills').getSupportedAgents(),
      skills: require('../skills/index.json').skills,
    })
  } else if (root.ContextKilnCatalog) root.ContextKilnInstall = factory(root.ContextKilnCatalog)
})(globalThis, function (catalog) {
  const agents = Object.freeze(catalog.agents.map(({ id }) => id))
  const skills = new Set(catalog.skills.map(({ name }) => name))
  const slug = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/

  function format(names, agent, revision) {
    if (!Array.isArray(names) || !names.length || !names.every(name => skills.has(name) && slug.test(name))) {
      throw Error('Select at least one catalog skill.')
    }
    if (!agents.includes(agent) || !slug.test(agent)) throw Error('Choose a listed tool ID.')
    let source = 'soumyachk101/contextkiln'
    if (revision === 'local') source = '../contextkiln'
    else if (revision !== undefined) {
      if (typeof revision !== 'string' || !/^[a-f0-9]{40}$/i.test(revision)) throw Error('Enter a full 40-character commit SHA.')
      source += '@' + revision
    }
    return 'npx skills add ' + source + ' --skill ' + [...new Set(names)].join(' ') + ' -a ' + agent
  }

  return Object.freeze({ agents, format })
})
