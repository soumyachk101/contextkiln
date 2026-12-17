/**
 * [INPUT]: Reads the local catalog and delegates project commands to the shared formatter.
 * [OUTPUT]: Filters skills and tools, previews commands and exports prompts or Markdown instructions.
 * [POS]: Runs from index.html without fetching, persisting selections or executing commands.
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
;(function () {
  'use strict'

  const get = id => document.getElementById(id)
  const catalog = globalThis.ContextKilnCatalog
  const install = globalThis.ContextKilnInstall
  if (!catalog?.agents?.length || catalog.agents.length !== install?.agents?.length ||
      catalog.agents.some(({ id }, i) => id !== install.agents[i])) {
    get('catalog-error').hidden = false
    return
  }

  const search = get('search')
  const filter = get('kit-filter')
  const preset = get('preset')
  const agentSearch = get('agent-search')
  const agent = get('agent')
  const source = get('source')
  const revision = get('revision')
  const field = get('command')
  const detail = get('detail')
  const detailPick = get('detail-pick')
  const copy = get('copy')
  const copyStatus = get('copy-status')
  const prompt = get('prompt')
  const instructions = get('instructions')
  const promptStatus = get('prompt-status')
  const picked = new Set()
  const skills = new Map(catalog.skills.map(skill => [skill.name, skill]))
  const groups = new Map(catalog.kits.flatMap(kit => kit.skills.map(name => [name, kit.name])))
  const kits = new Map(catalog.kits.map(kit => [kit.name, kit]))
  const cards = new Map()
  let selectedAgent = 'codex'
  let active = ''
  let opener = null

  const node = (tag, text, className) => {
    const element = document.createElement(tag)
    if (text) element.textContent = text
    if (className) element.className = className
    return element
  }
  const title = slug => slug.charAt(0).toUpperCase() + slug.slice(1)
  const words = value => value.toLowerCase().trim().split(/\s+/).filter(Boolean)

  get('version').textContent = 'v' + catalog.version
  get('catalog-summary').textContent = skills.size + ' SKILLS   /   ' + kits.size + ' FIELD KITS   /   ' + catalog.agents.length + ' INSTALL TARGETS'
  for (const kit of kits.values()) {
    filter.add(new Option(title(kit.name), kit.name))
    preset.add(new Option(title(kit.name), kit.name))
  }

  function updateAgents() {
    const parts = words(agentSearch.value)
    const matches = catalog.agents.filter(({ name, id }) => {
      const text = (name + ' ' + id).toLowerCase()
      return parts.every(part => text.includes(part))
    })
    // Filtering must never switch the command to a different tool by itself.
    agent.replaceChildren(...matches.map(({ name, id }) => new Option(name, id)))
    agent.disabled = matches.length === 0
    agent.value = selectedAgent
    if (!agent.value) {
      const placeholder = new Option(matches.length ? 'Choose a matching tool' : 'No matching tools', '')
      placeholder.disabled = true
      agent.prepend(placeholder)
      agent.value = ''
    }
    updateTarget()
  }

  function updateTarget() {
    if (agent.value) selectedAgent = agent.value
    const count = agent.querySelectorAll('option:enabled').length
    const label = count + (count === 1 ? ' match' : ' matches')
    let hint = agent.value ? 'ID ' + agent.value : 'Choose a tool to continue.'
    if (agent.value === 'universal') hint = 'Universal requires a tool that reads .agents/skills.'
    get('agent-status').textContent = count ? label + ' · ' + hint
      : 'No match. Clear the search or open Read skill and choose Copy instructions for chat.'
    updateCommand()
  }

  function buildCards() {
    const fragment = document.createDocumentFragment()
    for (const skill of skills.values()) {
      const card = node('article', '', 'skill')
      const tag = node('p', title(groups.get(skill.name)), 'tag')
      const heading = node('h3', skill.name)
      const reading = node('button', 'Read skill', 'quiet')
      reading.type = 'button'
      reading.setAttribute('aria-label', 'Read skill: ' + skill.name)
      reading.addEventListener('click', () => openSkill(skill, reading))
      const pick = node('button', '', 'skill-pick')
      pick.type = 'button'
      pick.setAttribute('aria-label', 'Select skill: ' + skill.name)
      pick.addEventListener('click', () => toggle(skill.name))
      const controls = node('div', '', 'card-actions')
      controls.append(reading, pick)
      card.append(tag, heading, node('p', skill.description, 'description'), controls)
      cards.set(skill.name, { card, pick })
      fragment.append(card)
    }
    get('skills').append(fragment)
  }

  function updateFilters() {
    const parts = words(search.value)
    let count = 0
    for (const [name, { card }] of cards) {
      const text = (name + ' ' + skills.get(name).description).toLowerCase()
      card.hidden = (filter.value && groups.get(name) !== filter.value) || !parts.every(part => text.includes(part))
      if (!card.hidden) count++
    }
    get('results').textContent = count + (count === 1 ? ' skill shown' : ' skills shown')
    get('no-results').hidden = count !== 0
    get('clear-filters').hidden = !search.value && !filter.value
  }

  function updatePicked() {
    const list = []
    for (const [name, { pick }] of cards) {
      pick.setAttribute('aria-pressed', String(picked.has(name)))
      pick.textContent = picked.has(name) ? 'Added' : 'Add'
    }
    for (const name of picked) {
      const row = node('li')
      const remove = node('button', 'Remove', 'quiet')
      remove.type = 'button'
      remove.setAttribute('aria-label', 'Remove skill: ' + name)
      remove.addEventListener('click', () => {
        toggle(name)
        const next = get('picked').querySelector('button')
        ;(next || preset).focus()
      })
      row.append(node('code', name), remove)
      list.push(row)
    }
    get('picked').replaceChildren(...list)
    get('selected-count').textContent = picked.size + ' selected'
    get('empty-kit').hidden = picked.size > 0
    get('clear-kit').disabled = picked.size === 0
    if (active) detailPick.textContent = picked.has(active) ? 'Remove from kit' : 'Add to kit'
    updateCommand()
  }

  function toggle(name) {
    if (picked.has(name)) picked.delete(name)
    else picked.add(name)
    updatePicked()
  }

  function updateCommand() {
    const mode = source.value
    const pin = revision.value.trim()
    get('commit-field').hidden = mode !== 'commit'
    get('source-note').textContent = {
      local: 'From a project next to a folder named contextkiln. Uses this checkout, including an unmerged branch.',
      commit: 'Use the full SHA of a commit that is already on GitHub.',
      default: 'Follows the default branch. Skills from an unmerged branch may not be available there.',
    }[mode]
    copyStatus.textContent = ''
    if (!agent.value) {
      field.value = ''
      field.placeholder = 'Choose a target editor or CLI.'
      copy.disabled = true
      return
    }
    try {
      field.value = install.format([...picked], agent.value, mode === 'local' ? 'local' : mode === 'commit' ? pin : undefined)
      copy.disabled = false
    } catch (error) {
      field.value = ''
      field.placeholder = error.message
      copy.disabled = true
    }
  }

  // Render the small Markdown subset used by the skill files. Insert text,
  // never HTML; when a new syntax appears, its text is still readable.
  function markdown(parent, raw) {
    let code = null
    for (const line of raw.split('\n')) {
      if (line.startsWith('```')) {
        if (code) code = null
        else {
          code = node('pre')
          parent.append(code)
        }
        continue
      }
      if (code) {
        code.append(line + '\n')
        continue
      }
      const match = /^(#{1,6}) (.+)$/.exec(line)
      if (match) parent.append(node('h' + Math.min(6, match[1].length + 2), match[2]))
      else if (line.trim()) {
        const paragraph = node('p')
        for (const part of line.split(/(`[^`]+`|\*\*[^*]+\*\*)/g)) {
          if (part.startsWith('`') && part.endsWith('`') && part.length > 1) paragraph.append(node('code', part.slice(1, -1)))
          else if (part.startsWith('**') && part.endsWith('**') && part.length > 4) paragraph.append(node('strong', part.slice(2, -2)))
          else paragraph.append(part)
        }
        parent.append(paragraph)
      }
    }
  }

  function openSkill(skill, trigger) {
    active = skill.name
    opener = trigger
    get('detail-heading').textContent = skill.name
    get('detail-kit').textContent = 'SKILL / ' + groups.get(skill.name).toUpperCase()
    get('detail-source').href = '../skills/' + skill.name + '/SKILL.md'
    const download = get('download-skill')
    download.download = skill.name + '.md'
    download.href = 'data:text/markdown;charset=utf-8,' + encodeURIComponent(skill.body + '\n')
    prompt.value = skill.prompt
    instructions.value = skill.body
    promptStatus.textContent = ''
    const body = get('detail-body')
    body.replaceChildren(node('p', skill.description, 'detail-description'))
    markdown(body, skill.body.replace(skill.prompt, ''))
    detailPick.textContent = picked.has(active) ? 'Remove from kit' : 'Add to kit'
    detail.showModal()
    detail.scrollTop = 0
  }

  detailPick.addEventListener('click', () => toggle(active))
  detail.addEventListener('close', () => {
    active = ''
    prompt.value = ''
    instructions.value = ''
    instructions.hidden = true
    opener?.focus()
    opener = null
  })
  search.addEventListener('input', updateFilters)
  filter.addEventListener('change', updateFilters)
  get('clear-filters').addEventListener('click', () => {
    search.value = ''
    filter.value = ''
    updateFilters()
    search.focus()
  })
  preset.addEventListener('change', () => {
    get('apply-preset').disabled = !kits.has(preset.value)
    const task = kits.get(preset.value)?.task
    get('preset-note').textContent = task
      ? task + ' Loading replaces the current selection.'
      : 'Loading a kit replaces your current selection.'
  })
  get('apply-preset').addEventListener('click', () => {
    const kit = kits.get(preset.value)
    if (!kit) return
    picked.clear()
    for (const name of kit.skills) picked.add(name)
    updatePicked()
  })
  get('clear-kit').addEventListener('click', () => {
    picked.clear()
    updatePicked()
    preset.focus()
  })
  agentSearch.addEventListener('input', updateAgents)
  agent.addEventListener('change', updateTarget)
  source.addEventListener('change', updateCommand)
  revision.addEventListener('input', updateCommand)
  async function copyText(input, status, label) {
    if (!input.value) return
    if (status === promptStatus) instructions.hidden = true
    const attempted = input.value
    try {
      await navigator.clipboard.writeText(attempted)
      if (input.value === attempted) status.textContent = label + ' copied.'
    } catch {
      if (input.value !== attempted) return
      input.hidden = false
      input.focus()
      input.select()
      status.textContent = input === instructions ? 'Clipboard unavailable. Copy the selected instructions manually.'
        : 'Clipboard unavailable. The ' + label.toLowerCase() + ' is selected; copy it manually.'
    }
  }
  copy.addEventListener('click', () => copyText(field, copyStatus, 'Command'))
  get('copy-prompt').addEventListener('click', () => copyText(prompt, promptStatus, 'Prompt'))
  get('copy-instructions').addEventListener('click', () => copyText(instructions, promptStatus, 'Instructions'))

  buildCards()
  updateAgents()
  updateFilters()
  updatePicked()
})()
