/**
 * [INPUT]: Uses the local skill records, field kits and the pinned target registry.
 * [OUTPUT]: Builds the README tool list and a copyable chat example for each skill.
 * [POS]: The catalog generator writes both references. The validator checks them without network access.
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import { kits, skills } from '../lib/catalog.mjs'

export function toolList(registry) {
  const sorted = registry.toSorted((a, b) => a.name.localeCompare(b.name, 'en'))
  return [false, true].map(shared => {
    const group = sorted.filter(tool => tool.universal === shared)
    const label = shared ? 'targets using `.agents/skills`' : 'targets using tool-specific project paths'
    return [
      '**' + group.length + ' ' + label + '**', '',
      '| Tool | `--agent` ID |', '| --- | --- |',
      ...group.map(tool => '| ' + tool.name + (tool.globalSkillsDir ? '' : ' (project only)') + ' | `' + tool.id + '` |'),
    ].join('\n')
  }).join('\n\n')
}

export function promptGuide() {
  const sections = [
    '# Chat examples',
    'Choose an installed skill and adapt its example to your project. Paste only the text in the box into chat. ' +
    'If your tool has no skill loader, copy the full instructions from the [Workshop](../explorer/README.md) first.',
    'For [Claude Code](https://code.claude.com/docs/en/skills), use the short slash command for a project skill or the namespaced command for the plugin. ' +
    'For [Codex CLI](https://learn.chatgpt.com/docs/build-skills), select the skill with `$`. ' +
    'See [other tools](../README.md#chat-commands) for their own syntax.',
    kits.map(kit => '[' + kit.name + '](#' + kit.name + ')').join(' · '),
  ]
  for (const kit of kits) {
    sections.push('## ' + kit.name, kit.task)
    for (const name of kit.skills) {
      const skill = skills.get(name)
      sections.push(
        '### [' + name + '](../skills/' + name + '/SKILL.md)',
        '`/' + name + '` · `/contextkiln:' + name + '` · `$' + name + '`',
        '```text\n' + skill.prompt + '\n```',
      )
    }
  }
  return sections.join('\n\n') + '\n'
}
