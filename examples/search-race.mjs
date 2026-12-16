// A tiny local UI-state fixture. Control response order, not elapsed time.
import assert from 'node:assert/strict'

function searchBox(guarded) {
  let generation = 0
  let results = []

  return {
    async search(response) {
      const request = ++generation
      const items = await response
      if (!guarded || request === generation) results = items
    },
    reset() {
      generation++
      results = []
    },
    read: () => results.join(', ') || '(empty)',
  }
}

async function replay(guarded) {
  const reset = searchBox(guarded)
  const tea = Promise.withResolvers()
  const first = reset.search(tea.promise)
  reset.reset()
  tea.resolve(['tea'])
  await first

  const replaced = searchBox(guarded)
  const old = Promise.withResolvers()
  const pending = replaced.search(old.promise)
  await replaced.search(Promise.resolve(['coffee']))
  old.resolve(['tea'])
  await pending

  const control = searchBox(guarded)
  await control.search(Promise.resolve(['tea']))

  return [reset.read(), replaced.read(), control.read()]
}

const before = await replay(false)
const after = await replay(true)
assert.deepEqual(before, ['tea', 'tea', 'tea'], 'Fixture must expose both stale updates')
assert.deepEqual(after, ['(empty)', 'coffee', 'tea'], 'Only the current request may update results')

console.log('ContextKiln / Debug kit / Local search fixture\n')
console.log('Action'.padEnd(36) + 'Before'.padEnd(12) + 'After')
const actions = ['Reset, then tea arrives', 'Coffee arrives before older tea', 'Normal search for tea']
for (const [i, action] of actions.entries()) {
  console.log(action.padEnd(36) + before[i].padEnd(12) + after[i])
}
