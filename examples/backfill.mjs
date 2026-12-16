// A fixed source, a shrinking pending set and a simulated process restart.
// State lives in memory; this doesn't exercise a database or transaction log.
import assert from 'node:assert/strict'

const ids = [1, 2, 3, 4, 5]
const pageSize = 2

function copyPending(byKey) {
  const done = []
  let cursor = 0
  while (true) {
    const pending = ids.filter(id => !done.includes(id))
    const rest = byKey ? pending.filter(id => id > cursor) : pending.slice(cursor)
    const page = rest.slice(0, pageSize)
    if (!page.length) return done
    done.push(...page)
    cursor = byKey ? page.at(-1) : cursor + page.length
  }
}

function replay({ interrupt, deduplicate }) {
  const effects = []
  let checkpoint = 0
  function run(stopAfterWrite) {
    while (checkpoint < ids.length) {
      const page = ids.slice(checkpoint, checkpoint + pageSize)
      for (const id of page) {
        if (!deduplicate || !effects.includes(id)) effects.push(id)
      }
      if (stopAfterWrite) return
      checkpoint += page.length
    }
  }
  run(interrupt)
  // Resume with just the simulated durable effects and saved checkpoint.
  if (interrupt) run(false)
  const finished = [...effects]
  run(false)
  assert.deepEqual(effects, finished, 'Running a completed batch must be a no-op')
  return effects
}

const skipped = copyPending(false)
const repeated = replay({ interrupt: true, deduplicate: false })
const control = replay({ interrupt: false, deduplicate: false })
assert.deepEqual(skipped, [1, 2, 5])
assert.deepEqual(repeated, [1, 2, 1, 2, 3, 4, 5])
assert.deepEqual(control, ids)
const cases = [
  ['Offset over pending rows', skipped, copyPending(true)],
  ['Restart after writing', repeated, replay({ interrupt: true, deduplicate: true })],
  ['Uninterrupted copy', control, replay({ interrupt: false, deduplicate: true })],
]

console.log('ContextKiln / Data kit / In-memory backfill\n')
console.log('Case'.padEnd(28) + 'Before'.padEnd(18) + 'After')
for (const [label, before, after] of cases) {
  assert.deepEqual(after, ids, label)
  console.log(label.padEnd(28) + before.join(',').padEnd(18) + after.join(','))
}
